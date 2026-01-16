from datetime import datetime

from pydantic import BaseModel


class EquipoDTOResponse(BaseModel):
    id: str
    nombre: str
    lider: str
    proyectos: list[str]
    activo: bool
    fechaCreacion: datetime


class EquipoDTOCreate(BaseModel):
    nombre: str
    lider: str
    proyectos: list[str] = []
    activo: bool = True
    fechaCreacion: datetime

class EquipoDTOUpdate(BaseModel):
    nombre: str | None = None
    lider: str | None = None
    proyectos: list[str] | None = None
    activo: bool | None = None
    fechaCreacion: datetime | None = None