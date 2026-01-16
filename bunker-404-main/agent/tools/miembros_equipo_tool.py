import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type


from tools.url import BASE_URL

async def obtener_miembros_equipo_func(equipo_id: str) -> list[str]:
    """Obtiene los IDs de los miembros de un equipo dado su ID."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/equipos/{equipo_id}/miembros")
            resp.raise_for_status()
            miembros = resp.json()
            print(miembros)
            return miembros 
        except Exception as e:
            print(f"Error al obtener miembros del equipo: {e}")
            return []
        

# --- Definición de Esquemas de Entrada (Pydantic BaseModel) para las Herramientas ---
# Estos esquemas se utilizan para el `args_schema` de las herramientas BaseModel.

class EquipoIDInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un ID de equipo."""
    id_equipo: str = Field(description="El identificador único del equipo (ID).")

class ObtenerMiembrosEquipoTool(BaseTool):
    """
    Herramienta para obtener los IDs de los miembros de un equipo dado su ID.
    Útil para saber quiénes integran un equipo específico.
    """
    name: str = "obtener_miembros_equipo" # Renombrado para ser más explícito como tool
    description: str = (
        "Devuelve una lista de los IDs de los miembros que pertenecen a un equipo específico en formato JSON. "
        "Usa esta herramienta cuando necesites saber quiénes son los integrantes de un equipo. "
        "Requiere el 'equipo_id' (string) como argumento. "
        "Ejemplo de uso: obtener_miembros_equipo(equipo_id='ID_DEL_EQUIPO')"
    )
    args_schema: Type[BaseModel] = EquipoIDInput # Reutiliza EquipoIDInput

    async def _arun(self, equipo_id: str) -> str:
        """Ejecución asíncrona que llama a la función de lógica."""
        return await obtener_miembros_equipo_func(equipo_id)

    def _run(self, equipo_id: str) -> str:
        raise NotImplementedError("La herramienta obtener_miembros_equipo está diseñada para uso asíncrono (_arun).")

