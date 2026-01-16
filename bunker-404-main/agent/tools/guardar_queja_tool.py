import asyncio
from langchain.tools import BaseTool
from typing import Type
from pydantic import BaseModel, Field
import httpx

from tools.url import API_BASE

class DatosQueja(BaseModel):
    queja: dict = Field(description="La queja estructurada que se quiere guardar.")

class GuardarQuejaTool(BaseTool):
    name: str = "guardar_queja_tool"
    description: str = "Si usas las tools para ver si es una queja y te devuelve una,tenes que usar esta" 
    " herramienta para Guarda una queja laboral en la base de datos."

    args_schema: Type[BaseModel] = DatosQueja

    async def _arun(self, queja: dict) -> str:
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(f"{API_BASE}/quejas/", json=queja)
                response.raise_for_status()
                return "Queja guardada correctamente en la base de datos."
            except Exception as e:
                return f"Error al guardar la queja: {e}"

    def _run(self, queja: dict) -> str:
        return asyncio.run(self._arun(queja))