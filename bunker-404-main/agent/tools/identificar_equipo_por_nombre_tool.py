import httpx 
import json 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import BASE_URL

async def identificar_equipo_por_nombre_func(nombre: str) -> str :
    """Busca si el destinatario mencionado es un equipo registrado por nombre y devuelve su JSON."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/equipos/nombre/{nombre}")
            resp.raise_for_status()
            equipo = resp.json()
            return json.dumps(equipo)
        except Exception as e:
            print(f"Error al obtener equipos del usuario: {e}")
            return json.dumps({"error": f"No se encontró un equipo con el nombre '{nombre}' o hubo un error."})

class NombreInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un nombre (ej. de equipo)."""
    nombre: str = Field(description="El nombre a buscar (ej. nombre del equipo).")


class IdentificarEquipoTool(BaseTool):
    """
    Herramienta para identificar un equipo por su nombre y devolver su ID.
    Usa esta herramienta si el usuario menciona un equipo por su nombre y necesitas su ID interno.
    """
    name: str = "identificar_equipo" # Nombre de la tool en LangChain
    description: str = (
        "Dado un nombre de equipo, busca en el sistema y devuelve su ID y otros detalles en formato JSON. "
        "Usa esta herramienta si el usuario menciona un equipo por su nombre "
        "y necesitas obtener el ID correspondiente para futuras consultas. "
        "Ejemplo de uso: identificar_equipo(nombre='Equipo Beta')"
    )
    args_schema: Type[BaseModel] = NombreInput

    def _run(self, nombre: str) -> str:
        """Método síncrono (no debe usarse en un entorno asíncrono)."""
        raise NotImplementedError("La herramienta identificar_equipo está diseñada para uso asíncrono (_arun).")

    async def _arun(self, nombre: str) -> str:
        """Ejecución asíncrona que llama a la función de lógica."""
        return await identificar_equipo_por_nombre_func(nombre)

