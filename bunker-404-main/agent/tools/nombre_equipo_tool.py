import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type


from tools.url import BASE_URL

async def identificar_nombre_equipo_func(id_equipo: str) -> str :
    """Busca el nombre descriptivo de un equipo dado su ID."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/equipos/{id_equipo.capitalize()}")
            resp.raise_for_status()
            equipo = resp.json()
            nombre_equipo = equipo.get("nombre")
            if nombre_equipo:
                return nombre_equipo
            else:
                return f"No se encontró el nombre para el equipo ID: {id_equipo}."
        except Exception as e:
            print(f"Error al buscar equipo por ID: {e}")
            return f"Error al buscar nombre para el equipo ID: {id_equipo}."

        

# --- Definición de Esquemas de Entrada (Pydantic BaseModel) para las Herramientas ---
# Estos esquemas se utilizan para el `args_schema` de las herramientas BaseModel.

class EquipoIDInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un ID de equipo."""
    id_equipo: str = Field(description="El identificador único del equipo (ID).")


class IdentificarNombreEquipoTool(BaseTool):
    """
    Herramienta para obtener el nombre descriptivo de un equipo dado su ID.
    Ideal para convertir IDs de equipo en nombres legibles para el usuario.
    """
    name: str = "identificar_nombre_equipo"
    description: str = (
        "Dado el ID de un equipo, devuelve su nombre descriptivo. "
        "Usa esta herramienta cuando ya tienes el ID de un equipo y necesitas mostrar su nombre. "
        "Requiere el 'id_equipo' (string) como argumento. "
        "Ejemplo de uso: identificar_nombre_equipo(id_equipo='ID_DEL_EQUIPO')"
        "Los id son del estilo Equipo_x,donde x es el numero del equipo"
    )
    args_schema: Type[BaseModel] = EquipoIDInput

    async def _arun(self, id_equipo: str) -> str:
        """Ejecución asíncrona que llama a la función de lógica."""
        return await identificar_nombre_equipo_func(id_equipo)

    def _run(self, id_equipo: str) -> str:
        raise NotImplementedError("La herramienta identificar_nombre_equipo está diseñada para uso asíncrono (_arun).")


