import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type
from tools.url import API_BASE


class ReportarRelacionInput(BaseModel):
    """Input schema for the reportar_relacion tool."""
    emisor: str = Field(description="IID del empleado que reporta la relación.")
    receptor: str = Field(description="ID del otro empleado involucrado en la relación.")
    descripcion: str = Field(description="Una descripción de la relación.")
    tipo : str = Field(description="tipo de relacion")

async def reportar_relacion(emisor: str, receptor: str, descripcion: str, tipo: str) -> str:
    relacion_data = {
        "id_empleado_origen": emisor,
        "id_empleado": receptor,
        "tipo": tipo, 
        "contexto": descripcion
    }
    async with httpx.AsyncClient() as client:
        try:
            response = await client.patch(f"{API_BASE}/empleados/{emisor}/relacion", json=relacion_data)
            response.raise_for_status()
            return "Relación reportada con éxito."
        except httpx.HTTPStatusError as e:
            return f"Error HTTP al reportar relación: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            return f"Error general al reportar relación: {str(e)}"

class ReportarRelacionTool (BaseTool):

    name: str = "reportar_relacion"
    description: str = (
        "Reporta una relación entre dos empleados. "
        "Requiere 'emisor' (ID del empleado que reporta), 'receptor' (ID del otro empleado involucrado), "
        "'descripcion' (descripción de la relación, ej: buena relación trabajaron bien juntos en el equipo o mala relacion queja por 'acoso' - se dirige a mí con tono agresivo "
        "y 'tipo' (tipo de relacion:buena,mala,hostil,etc). "
        "Devuelve una confirmación de éxito o un mensaje de error. "
        "Pueden ser  buena o mala la relacion"
        "Ejemplo de uso: reportar_relacion(emisor='user_A', receptor='user_B', descripcion='hostil', id_tema='tema_XYZ')"
    )
    args_schema: Type[BaseModel] = ReportarRelacionInput

    async def _arun(self, emisor: str, receptor: str, descripcion: str, tipo: str) -> str:
        return await reportar_relacion(emisor, receptor, descripcion, tipo)

    def _run(self, emisor: str, receptor: str, descripcion: str, tipo: str) -> str:
 
        raise NotImplementedError("La herramienta reportar_relacion está diseñada para uso asíncrono (_arun).")

