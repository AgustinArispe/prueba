from fastapi import APIRouter, HTTPException
from typing import List

from schemas.EquiposDTO import EquipoDTOResponse, EquipoDTOCreate, EquipoDTOUpdate
from services.EquipoFS import get_all_equipos, get_equipo_by_id, get_equipo_by_nombre, get_id_miembros, create_equipo, \
    update_equipo, delete_equipo, create_bulk_equipos

router = APIRouter(prefix="/equipos", tags=["Equipos"])


@router.get("/", response_model=list[EquipoDTOResponse])
def read_equipos():
    return get_all_equipos()


@router.get("/{id_equipo}", response_model=EquipoDTOResponse)
def read_equipo(id_equipo: str):
    equipo = get_equipo_by_id(id_equipo)
    if equipo is None:
        raise HTTPException(status_code=404, detail="Equipo no encontrado")
    return equipo


@router.get("/nombre/{nombre}", response_model=List[EquipoDTOResponse])
def read_equipo_by_nombre(nombre: str):
    equipo = get_equipo_by_nombre(nombre)
    if (equipo is None):
        raise HTTPException(status_code=404, detail="Equipo no encontrado")
    return equipo


@router.get("/{id_equipo}/miembros", response_model=list[str])
def get_miembros(id_equipo: str):
    miembros = get_id_miembros(id_equipo)
    if miembros is None:
        raise HTTPException(status_code=404, detail="Equipo no encontrado")
    if not miembros:
        raise HTTPException(status_code=404, detail="El equipo no tiene miembros")

    return miembros


@router.post("/", response_model=EquipoDTOResponse)
def create(equipo: EquipoDTOCreate) -> EquipoDTOResponse:
    return create_equipo(equipo)


@router.put("/{id_equipo}", response_model=EquipoDTOResponse)
def update(id_equipo: str, equipo: EquipoDTOUpdate):
    return update_equipo(id_equipo, equipo)


@router.delete("/{id_equipo}")
def delete(id_equipo: str):
    return delete_equipo(id_equipo)


@router.post("/create_bulk", response_model=list[EquipoDTOResponse])
def create_bulk(equipos: List[EquipoDTOCreate]) -> List[EquipoDTOResponse]:
    """
    Crea múltiples equipos en una sola solicitud.
    :param equipos: Lista de objetos EquipoDTOCreate.
    :return: Lista de objetos EquipoDTOResponse creados.
    """
    return create_bulk_equipos(equipos)

@router.delete("/")
def delete_all():
    """
    Elimina todos los equipos de la base de datos.
    """
    from services.EquipoFS import delete_all_equipos
    delete_all_equipos()
    return {"message": "Todos los equipos han sido eliminados."}