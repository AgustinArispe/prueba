from pydantic import BaseModel
from typing import Optional, List


class Queja(BaseModel):
    id: Optional[str] = None
    remitente: Optional[str] = None
    destinatario: Optional[str] = None
    texto: Optional[str] = None
    tipo: str = "Otro"
    emociones: List[str] = []
    nombres_mencionados: List[str] = []
    conflictos: List[str] = []
    fecha_creacion: str = ""