from fastapi import APIRouter, HTTPException
from model.Queja_Clase import Queja
from services.QuejaFS import create_queja, get_all_quejas, get_queja_by_id, get_quejas_between_empleados, \
    create_bulk_quejas
from typing import List

router = APIRouter(prefix="/quejas", tags=["Quejas"])


@router.post("/", response_model=Queja)
def create(queja: Queja):
    return create_queja(queja)


@router.get("/", response_model=List[Queja])
def read_quejas():
    return get_all_quejas()


@router.get("/{queja_id}", response_model=Queja)
def read_queja(queja_id: str):
    queja = get_queja_by_id(queja_id)
    if queja is None:
        raise HTTPException(status_code=404, detail="Queja no encontrada")
    return queja


@router.get("/{id1}/{id2}", response_model=List[Queja])
def read_quejas_entre_empleados(id1: str, id2: str):
    quejas = get_quejas_between_empleados(id1, id2)
    if quejas:
        return quejas
    else:
        raise HTTPException(status_code=404, detail="No existen quejas entre los empleados")


@router.post("/create_bulk", response_model=List[Queja])
def create_bulk(quejas: List[Queja]) -> List[Queja]:
    """
    Crea múltiples quejas en la base de datos.
    """
    return create_bulk_quejas(quejas)


@router.delete("/")
def delete_all():
    """
    Elimina todas las quejas de la base de datos.
    """
    from services.QuejaFS import delete_all_quejas
    delete_all_quejas()
    return {"message": "Todas las quejas han sido eliminadas."}
