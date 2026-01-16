from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class Equipo(BaseModel):
    id: Optional[str] = None
    nombre: str
    miembros: list[str]
    lider: str
    proyectos: list[str]
    activo: bool
    fechaCreacion: datetime

    class Config:
        arbitrary_types_allowed = True