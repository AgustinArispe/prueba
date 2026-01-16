import httpx 
import json 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

# --- Define Input Schemas (Pydantic BaseModel) ---

from tools.url import API_BASE


class ConsultarRelacionesInput(BaseModel):
    id_empleado: str = Field(description="ID del empleado del cual se quieren consultar las relaciones.")


async def consultar_relaciones_empleado(id_empleado: str) -> str:

    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{API_BASE}/empleados/{id_empleado}/relaciones")
            response.raise_for_status()
            relaciones = response.json()
            if not relaciones:
                return f"El empleado {id_empleado} no tiene relaciones registradas."
            relaciones_str = "\n".join([
                f"- Relación con {r['id_empleado']}: tipo '{r['tipo']}', contexto: {r['contexto']}"
                for r in relaciones
            ])
            return f"Relaciones de {id_empleado}:\n{relaciones_str}"
    except httpx.HTTPStatusError as e:
        return f"Error HTTP al consultar relaciones: {e.response.status_code} - {e.response.text}"
    except Exception as e:
        return f"Ocurrió un error al consultar relaciones: {str(e)}"

class ConsultarRelacionesTool(BaseTool):
    name: str = "consultar_relaciones"
    description: str = (
        "Consulta las relaciones registradas de un empleado a partir de su ID. "
        "Devuelve una lista con tipo y contexto de cada relación."
    )
    args_schema: Type[BaseModel] = ConsultarRelacionesInput

    async def _arun(self, id_empleado: str) -> str:
        return await consultar_relaciones_empleado(id_empleado)

    def _run(self, id_empleado: str) -> str:
        raise NotImplementedError("Esta herramienta solo se puede usar de forma asíncrona.")

