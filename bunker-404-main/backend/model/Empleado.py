from pydantic import BaseModel
from typing import List, Dict


class Relacion(BaseModel):
    id_empleado: str
    tipo: str
    contexto: str


class Empleado(BaseModel):
    nombre: str
    apellido: str
    avatar: str
    email: str
    rol: str
    equipos_id: str
    relaciones: List[Relacion] = []
