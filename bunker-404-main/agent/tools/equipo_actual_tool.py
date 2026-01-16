import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import BASE_URL


async def equipo_actual_de_usuario_func(usuario_id: str) -> str:
    """Obtiene el ID del equipo actual al que pertenece un usuario."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/empleados/{usuario_id}/equipo")
            resp.raise_for_status()
            equipo = resp.json()
            return equipo["id"]
        except Exception as e:
            print(f"Error al obtener equipo actual: {e}")
            return "No se pudo obtener el equipo actual del usuario."

class UsuarioIDInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un ID de usuario."""
    usuario_id: str = Field(description="El identificador único del usuario (ID).")

class IdentificarEquipoActualdeUsuarioTool(BaseTool):
    """
    Herramienta para obtener el ID del equipo actual al que pertenece un usuario.
    Ideal para saber la situación actual de un usuario en términos de asignación de equipo.
    """
    name: str = "equipo_actual_de_usuario"
    description: str = (
        "Devuelve el ID del equipo al que pertenece actualmente un usuario. "
        "Usa esta herramienta para saber cuál es el equipo activo de un usuario. "
        "Requiere el 'usuario_id' (string) como argumento. "
        "Ejemplo de uso: equipo_actual_de_usuario(usuario_id='ID_DEL_USUARIO')"
    )
    args_schema: Type[BaseModel] = UsuarioIDInput

    async def _arun(self, usuario_id: str) -> str:
        """Ejecución asíncrona que llama a la función de lógica."""
        return await equipo_actual_de_usuario_func(usuario_id)

    def _run(self, usuario_id: str) -> str:
        raise NotImplementedError("La herramienta equipo_actual_de_usuario está diseñada para uso asíncrono (_arun).")

