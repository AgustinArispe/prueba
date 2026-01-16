import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import BASE_URL
from tools.url import BASE_URL, API_BASE

async def jefe_de_usuario_func(usuario_id: str) -> str | None:
    """Obtiene el ID del jefe directo de un usuario."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/empleados/{usuario_id}/jefe")
            resp.raise_for_status()
            jefe = resp.json()
            return jefe
        except Exception as e:
            print(f"Error al obtener jefe: {e}")
            return None


class UsuarioIDInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un ID de usuario."""
    usuario_id: str = Field(description="El identificador único del usuario (ID).")

class IdentificarJefeTool(BaseTool):
    """
    Herramienta para obtener el ID del jefe directo de un usuario.
    Útil para identificar la línea de reporte de un empleado.
    """
    name: str = "identificar_jefe"
    description: str = (
        "Devuelve el ID del jefe directo de un usuario dado su ID. "
        "Usa esta herramienta para identificar al supervisor o líder de un empleado. "
        "Requiere el 'usuario_id' (string) como argumento. "
        "Ejemplo de uso: identificar_jefe(usuario_id='ID_DEL_USUARIO')"
    )
    args_schema: Type[BaseModel] = UsuarioIDInput

    async def _arun(self, usuario_id: str) -> str:
        """Ejecución asíncrona que llama a la función de lógica."""
        jefe_id = await jefe_de_usuario_func(usuario_id)
        if jefe_id:
            # Ahora jefe_id es una cadena , por lo que la concatenación es segura.
            return f"El ID del jefe es: {jefe_id}"
        else:
            # Importante: siempre devuelve una cadena no vacía y significativa
            return "No se encontró un jefe para el usuario especificado." 

    def _run(self, usuario_id: str) -> str:
        raise NotImplementedError("La herramienta identificar_jefe está diseñada para uso asíncrono (_arun).")
