import httpx 
import json 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import API_BASE


# --- Define Input Schemas (Pydantic BaseModel) ---

class ObtenerRelacionInput(BaseModel):
     """Esquema de entrada para herramientas que requieren dos IDs de usuario."""
     emisor_id: str = Field(description="El ID del primer usuario en la relacion.")
     receptor_id: str = Field(description="El ID del segundo usuario en la relacion.")


async def obtener_relacion(emisor_id: str, receptor_id: str) -> str:

    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{API_BASE}/empleados/relacion/{emisor_id}/{receptor_id}")
            response.raise_for_status() 
            relacion_data = response.json()
            if not relacion_data:
                return "No se encontró ninguna relación entre estas personas."
            
            if isinstance(relacion_data, dict):
                return json.dumps(relacion_data) 
            return str(relacion_data) 

        except httpx.HTTPStatusError as e:
            if e.response.status_code == 404:
                return "No se encontró ninguna relación entre estas personas."
            return f"Error HTTP al obtener relación: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            return f"Error general al obtener relación: {str(e)}"

class ObtenerRelacionTool(BaseTool):
    """
    Tool to get information about the relationship between two employees.
    """
    name: str = "obtener_relacion"
    description: str = (
        "Devuelve información sobre la relación entre dos empleados. "
        "Requiere 'emisor_id' (ID del primer empleado) y 'receptor_id' (ID del segundo empleado). "
        "Asegúrate de tener el ID del receptor antes de usar esta herramienta. "
        "Devuelve un resumen de la relación en formato JSON si existe. "
        "Ejemplo de uso: obtener_relacion(emisor_id='user_A', receptor_id='user_B')"
        "Usala cuando necesites contexto"
    )
    args_schema: Type[BaseModel] = ObtenerRelacionInput

    async def _arun(self, emisor_id: str, receptor_id: str) -> str:
        """
        Asynchronous execution of the tool to get relationship information.
        """
        return await obtener_relacion(emisor_id, receptor_id) + "Recorda usarlo como contexto para la conversación,pero no des información sensible"

    def _run(self, emisor_id: str, receptor_id: str) -> str:

        raise NotImplementedError("La herramienta obtener_relacion está diseñada para uso asíncrono (_arun).")



