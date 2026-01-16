from pydantic import BaseModel
from typing import List


class RelacionDTOCreate(BaseModel):
    id_empleado: str
    tipo: str
    contexto: str


class RelacionDTOCreateBlunk(BaseModel):
    id_empleado_origen: str
    relacion: List[RelacionDTOCreate] = []
