import httpx 
import json 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type, List

from tools.url import BASE_URL

# --- Definición de Esquemas de Entrada (Pydantic BaseModel) ---

class BuscarUsuarioInput(BaseModel):
    """Esquema de entrada para la herramienta de identificación de usuario."""
    nombre: str = Field(description="El nombre del usuario a buscar (ej. 'Juan').")
    user_id: str = Field(description="El ID del usuario que está realizando la consulta (user_id), usado para desambiguar si hay múltiples coincidencias.")

# --- Implementación de Herramienta  ---

class IdentificarUsuarioTool(BaseTool):
    """
    Herramienta para identificar a un usuario específico por su nombre,
    con capacidad de desambiguación si hay múltiples coincidencias.
    """
    name: str = "identificar_usuario"
    description: str = (
        "Usa esta herramienta para encontrar el ID de un usuario a partir de su nombre. "
        "Si hay varias personas con el mismo nombre, intentará desambiguar usando la información "
        "del equipo y el jefe del usuario que realiza la consulta (user_id). "
        "Devuelve el ID del usuario como un string si se encuentra un único resultado. "
        "Si hay múltiples coincidencias y no puede desambiguar, devuelve un string JSON con una lista "
        "de las posibles opciones (id, nombre, apellido, rol). "
        "Requiere 'nombre' (string) del usuario a buscar y 'user_id' (string) del remitente de la consulta como argumentos. "
        "Ejemplo de uso: identificar_usuario(nombre='Juan', user_id='emp_1')"
    )
    args_schema: Type[BaseModel] = BuscarUsuarioInput

    async def _arun(self, nombre: str, user_id: str) -> str:
        """
        Ejecución asíncrona de la herramienta para buscar e identificar un usuario.
        La lógica de llamadas a la API y desambiguación se realiza directamente aquí.
        """
        async with httpx.AsyncClient() as client:
            try:
                # 1. Buscar empleados por nombre
                empleados_resp = await client.get(f"{BASE_URL}/empleados/nombre/{nombre}")
                empleados_resp.raise_for_status()
                empleados = empleados_resp.json()
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    return f"No se encontró ningún usuario con el nombre '{nombre}'."
                return f"Error HTTP al buscar usuarios por nombre: {e.response.status_code} - {e.response.text}"
            except Exception as e:
                return f"Error consultando empleados por nombre: {str(e)}"

            if not empleados:
                return f"No se encontró ningún usuario con el nombre '{nombre}'."

            if len(empleados) == 1:
                return empleados[0]["id"] # Devuelve el ID único directamente

            # 2. Intentar desambiguar si hay múltiples coincidencias
            equipo_remitente = []
            jefe_remitente = None
            
            try:
                equipo_resp = await client.get(f"{BASE_URL}/empleados/{user_id}/equipo")
                equipo_resp.raise_for_status()
                equipo_remitente_data = equipo_resp.json()
                if isinstance(equipo_remitente_data, dict):
                    equipo_remitente = equipo_remitente_data.get("miembros", [])
            except (httpx.HTTPStatusError, Exception) as e:
                # No se pudo obtener el equipo, no es crítico para continuar
                print(f"DEBUG: No se pudo obtener equipo del remitente {user_id}: {e}")
                pass

            try:
                jefe_resp = await client.get(f"{BASE_URL}/empleados/{user_id}/jefe")
                jefe_resp.raise_for_status()
                jefe_remitente_data = jefe_resp.json()
                jefe_remitente = jefe_remitente_data.get("id") if isinstance(jefe_remitente_data, dict) else jefe_remitente_data
            except (httpx.HTTPStatusError, Exception) as e:
                # No se pudo obtener el jefe, no es crítico para continuar
                print(f"DEBUG: No se pudo obtener jefe del remitente {user_id}: {e}")
                pass

            candidatos_contexto = [
                e for e in empleados if (e["id"] in equipo_remitente or e["id"] == jefe_remitente)
            ]

            if len(candidatos_contexto) == 1:
                return candidatos_contexto[0]["id"] # Devuelve el ID único desambiguado

            # 3. Si aún hay ambigüedad, devuelve una lista de opciones para que el agente pida más detalles
            opciones = [
                {"id": c["id"], "nombre": c["nombre"], "apellido": c["apellido"], "rol": c["rol"]}
                for c in empleados # Devolvemos todas las coincidencias originales para que el agente tenga opciones
            ]
            # El agente interpretará este JSON y pedirá al usuario que especifique.
            return json.dumps({"coincidencias_multiples": opciones})

    async def _run(self, nombre: str, user_id: str) -> str:
       return await self._arun(nombre, user_id) 
      

# --- Función para obtener todas las herramientas de este módulo ---
def get_user_identification_tools() -> List[BaseTool]:
    """
    Retorna una lista con todas las instancias de herramientas de identificación de usuario.
    """
    return [IdentificarUsuarioTool()]

