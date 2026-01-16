import json
import httpx
from langchain.tools import BaseTool
from typing import Optional, Type
from pydantic import BaseModel, Field, PrivateAttr
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from config import llm
from langchain.schema import HumanMessage
import json
import re
import datetime
from tools.url import API_BASE



prompt_is_complaint = """
         Analiza el siguiente mensaje y responde únicamente con 'Sí' si el mensaje contiene una queja relacionada al trabajo. 
         Responde con 'No' si no es una queja o si es irrelevante.
         Mensaje:
            {mensaje}
        "¿Es una queja laboral?"
"""

prompt_extract_complaint = """
 Extrae la información estructurada de la siguiente queja laboral escrita en lenguaje natural.
  Texto:
         {mensaje}
        Devuélvela en formato JSON con los campos:
        - remitente (si se menciona, sino null)
        - destinatario (persona a la que se refiere la queja, si existe, sino null)
        - texto (la queja en sí, resumida)
        - tipo (uno de los siguientes: 'Sobrecarga de tareas', 'Conflicto social', 'Problema con liderazgo', 'Falta de recursos', 'Otro')
        - emociones (lista): las emociones que se pueden detectar en el mensaje
        - nombres_mencionados (lista)
        - conflictos (lista)
"""

def getTimeNow() -> str:
    """
    Retorna la fecha y hora actual en formato ISO
    """
    return datetime.datetime.now().isoformat()

def getComplaint(texto: str, user_id: str, destinatario_id: str) -> dict:
    prompt = prompt_extract_complaint.format(mensaje=texto)
    response = llm.invoke([HumanMessage(content=prompt)])
    raw_content = response.content
    
    # Eliminamos los backticks y posibles etiquetas como ```json
    cleaned_content = re.sub(r"^```(?:json)?\n|\n```$", "", raw_content.strip(), flags=re.IGNORECASE)
    #resultado = json.loads(response.content)
    try:
        resultado = json.loads(cleaned_content)
        #resultado["fecha_creacion"] = getTimeNow()
        print(resultado)
    except json.JSONDecodeError:
        resultado = {
            "remitente": None,
            "destinatario": None,
            "texto": None,
            "tipo": "Otro",
            "fecha_creacion": getTimeNow()
        }
    resultado["fecha_creacion"] = getTimeNow()
    resultado["remitente"] = user_id
    resultado["destinatario"] = destinatario_id
    #print(resultado)
    return resultado


def isComplaint(texto: str) -> bool:

    prompt = prompt_is_complaint.format(mensaje=texto)
    respuesta = llm.invoke([HumanMessage(content=prompt)]).content.strip().lower()
    return "sí" in respuesta or "si" in respuesta


def merge_quejas(queja_actual: dict, nueva_info: dict) -> dict:
    for key, value in nueva_info.items():
        if value is None or value == "":
            continue
        if key not in queja_actual or queja_actual[key] in [None, "", [], {}]:
            queja_actual[key] = value
        else:
            if isinstance(value, list) and isinstance(queja_actual[key], list):
                queja_actual[key] = list(set(queja_actual[key] + value))
            elif isinstance(value, str) and isinstance(queja_actual[key], str) and value not in queja_actual[key]:
                queja_actual[key] += "; " + value

    if "fecha_creacion" not in queja_actual:
        queja_actual["fecha_creacion"] = getTimeNow()

    return queja_actual


class queja(BaseModel):
    """Esquema de entrada para la herramienta historial_colaboracion."""
    user_id: str = Field(description="El ID del usuario (ej. 'emp_123').")
    destinatario_id: str = Field(descripcion="el id del usuario o equipo del cual se esta quejando")
    mensaje: str = Field(description="Toda la informacion necesaria  para regirtra una queja")

class QuejasTool(BaseTool):
    name: str = "quejas_tool"
    description: str =  (
        "Detecta y actualiza quejas de un usuario basado en su mensaje. "
        "Input debe ser un dict con 'user_id' y 'mensaje'. "
        "Devuelve una confirmación o indica que no hubo queja."
    )

    args_schema: Type[BaseModel] = queja
    _quejas_por_usuario: str = PrivateAttr(default_factory=dict)

    async def _arun(self, user_id: str, mensaje: str, destinatario_id: str) -> str:
        if isComplaint(mensaje):
            nueva_info = getComplaint(mensaje, user_id, destinatario_id)
            queja_actual = self._quejas_por_usuario.get(user_id)

            if not queja_actual:
                self._quejas_por_usuario[user_id] = nueva_info
                accion = "registró"
               # return f"Se registró una nueva queja para {user_id}."
                #return nueva_info
            else:
                self._quejas_por_usuario[user_id] = merge_quejas(queja_actual, nueva_info)
                accion = "actualizó"
               # return f"Se actualizó la queja para {user_id}."
                #return nueva_info
            
            async with httpx.AsyncClient() as client:
                try:
                    response = await client.post(f"{API_BASE}/quejas/", json=nueva_info)
                    response.raise_for_status()
                    return f"Se {accion} la queja para {user_id} y se guardó en la base de datos."
                except Exception as e:
                    return f"Se {accion} la queja para {user_id}, pero ocurrió un error al guardarla en la base de datos: {e}"   
        
        else:
            return "No se detectó queja."

    def _run(self, user_id: str, mensaje: str, destinatario_id: str)-> str:
        # async version, simplemente llama a _run
        return self._arun(input)

