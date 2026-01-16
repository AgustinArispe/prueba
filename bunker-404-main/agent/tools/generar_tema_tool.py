import json
from langchain.tools import BaseTool
from typing import OrderedDict, Type
from pydantic import BaseModel, Field, PrivateAttr

from config import llm
from langchain.schema import HumanMessage
import json
import re
import datetime
import httpx
import asyncio

from tools.url import  API_BASE


prompt_extract_tema = """
Analiza el siguiente fragmento de la conversación entre {user_id} y el bot,la persona que genero este tema es {destinatario_id} y genera un tema en formato JSON con esta estructura:

Devuélvela en formato JSON con los campos:
  emociones_detectadas (lista de emociones):
    formato:
      id_involucrado: id de la persona que genera la emoción (es {destinatario_id}),
      emocion: emoción detectada,
      intensidad: intensidad de la emoción (int),
      importancia: importancia de la emoción (int)
    se pueden detectar más de una emoción.
  resumen_causa: causa por la que se generó el tema
  id_inicio_mensaje: mensaje con el cual inicia
  id_fin_mensaje: mensaje con el cual termina el tema

Texto de la conversación:
{texto}
"""

def getTimeNow() -> str:
    return datetime.datetime.now().strftime("%Y-%m-%d")

def generar_tema(texto: str, user_id: str, destinatario_id: str) -> dict:
    prompt = prompt_extract_tema.format(texto=texto,user_id=user_id,destinatario_id=destinatario_id)
    response = llm.invoke([HumanMessage(content=prompt)])
    raw_content = response.content

    # Limpiar backticks y etiquetas si existen
    cleaned = re.sub(r"^```(?:json)?\n|\n```$", "", raw_content.strip(), flags=re.IGNORECASE)
    try:
        tema = json.loads(cleaned)
        if "fecha" not in tema:
         tema["fecha"] = getTimeNow()
        tema = OrderedDict([
           ("fecha", tema.get("fecha")),
           ("emociones_detectadas", tema.get("emociones_detectadas", [])),
           ("resumen_causa", tema.get("resumen_causa", "")),
           ("id_inicio_mensaje", tema.get("id_inicio_mensaje", "")),
           ("id_fin_mensaje", tema.get("id_fin_mensaje", ""))
        ])
    except json.JSONDecodeError:
        # En caso de error, devolver estructura vacía con fecha actual
        tema = {
            "fecha": getTimeNow(),
            "emociones_detectadas": [],
            "resumen_causa": "",
            "id_inicio_mensaje": "",
            "id_fin_mensaje": ""
        }
    return tema

async def guardar_tema(id_conversacion: str, tema: dict) -> str:
    async with httpx.AsyncClient() as client:
        try:
            
            response = await client.patch(f"{API_BASE}/conversations/{id_conversacion}/add_tema_y_emociones", json=tema)
            response.raise_for_status()
           
            print("tema:" + str(tema))
            return "Tema guardado exitosamente."
        except Exception as e:
            return f"Error al guardar tema: {e}"
        
class TemaInput(BaseModel):
    id_conversacion: str = Field(description="ID de la conversación")
    texto_conversacion: str = Field(description="Texto o resumen de la conversación para generar tema,toda la informacion necesaria")
    user_id: str = Field(description="El ID del usuario (ej. 'emp_123').")
    destinatario_id: str = Field(descripcion="el id del usuario o equipo del cual se esta quejando")


class TemaTool(BaseTool):
    name: str = "tema_tool"
    description: str = (
        "Usa esta herramienta siempre que se haya realizado una conversacion,no importa si es buena o mala"
        "Genera un tema a partir del texto de la conversación y lo guarda "
        "en la base de datos usando el endpoint."
    )

    args_schema: Type[BaseModel] = TemaInput

    _temas_por_conversacion: dict = PrivateAttr(default_factory=dict)

    async def _arun(self, id_conversacion: str, texto_conversacion: str, user_id: str, destinatario_id: str ) -> str:
        tema = generar_tema(texto_conversacion,user_id, destinatario_id)
        self._temas_por_conversacion[id_conversacion] = tema
        resultado_guardado = await guardar_tema(id_conversacion, tema)
        return resultado_guardado

    def _run(self, id_conversacion: str, texto_conversacion: str, user_id: str, destinatario_id: str) -> str:
        import asyncio
        return asyncio.run(self._arun(id_conversacion, texto_conversacion, user_id, destinatario_id))
    
