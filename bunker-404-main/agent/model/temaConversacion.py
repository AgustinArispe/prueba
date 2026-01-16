from pydantic import BaseModel
from typing import List
from datetime import date
from model.emocion import EmocionDetectada

class TemaInteraccion(BaseModel):
    fecha: date
    emociones_detectadas: List[EmocionDetectada]
    resumen_causa: str
    id_inicio_mensaje: str
    id_fin_mensaje: str

    class Config:
        arbitrary_types_allowed = True
