from pydantic import BaseModel
from typing import List

from model.Empleado import Relacion


class EmpleadoDTOCreate(BaseModel):
    nombre: str
    apellido: str
    avatar: str
    email: str
    rol: str
    equipos_id: str


class RelacionDTO(BaseModel):
    id_empleado: str
    tipo_relacion: str


class EmpleadoDTOResponseAll(BaseModel):
    id: str
    nombre: str
    apellido: str
    avatar: str
    email: str
    rol: str
    equipos: List[str] = []
    proyectos: List[str] = []
    departamento: str = []
    relaciones: List[RelacionDTO] = []
