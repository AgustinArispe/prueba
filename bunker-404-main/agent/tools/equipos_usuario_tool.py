import httpx 
import json 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import BASE_URL



async def equipo_de_usuario_func(usuario_id: str) -> str:
    """Obtiene una lista de los IDs de todos los equipos en los que ha participado un usuario."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/empleados/{usuario_id}")
            resp.raise_for_status()
            empleado = resp.json()
            equipos = empleado.get("equipos", [])
            return json.dumps({"equipos": equipos})
        except Exception as e:
            print(f"Error al obtener equipos del usuario: {e}")
            return []

class UsuarioIDInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un ID de usuario."""
    usuario_id: str = Field(description="El identificador único del usuario (ID).")
    
class EquiposdeUsuarioTool(BaseTool):
    """
    Herramienta para obtener todos los IDs de los equipos en los que ha participado un usuario.
    Ideal para entender su historial de participación en proyectos.
    """
    name: str = "equipos_de_usuario"
    description: str = (
        "Devuelve una lista de los IDs de todos los equipos a los que ha pertenecido un usuario en formato JSON. "
        "Usa esta herramienta si necesitas conocer todos los equipos (IDs) en los que ha participado un usuario. "
        "Requiere el 'usuario_id' (string) como argumento. "
        "Ejemplo de uso: equipos_de_usuario(usuario_id='ID_DEL_USUARIO')"
    )
    args_schema: Type[BaseModel] = UsuarioIDInput

    async def _arun(self, usuario_id: str) -> str:
        """Ejecución asíncrona que llama a la función de lógica."""
        return await equipo_de_usuario_func(usuario_id)

    def _run(self, usuario_id: str) -> str:
        raise NotImplementedError("La herramienta equipos_de_usuario está diseñada para uso asíncrono (_arun).")
