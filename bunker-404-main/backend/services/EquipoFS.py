from typing import List

from config.firebase_config import get_db
from model.Equipo import Equipo
from google.cloud.firestore import DocumentSnapshot
from datetime import datetime
from schemas.EquiposDTO import EquipoDTOResponse, EquipoDTOCreate

collection_name = "equipos"
db = get_db()


def get_all_equipos() -> List[EquipoDTOResponse]:
    docs = db.collection(collection_name).stream()
    equipos: List[EquipoDTOResponse] = []
    for doc in docs:
        data = doc.to_dict()
        data["id"] = doc.id  # Reasignás el ID desde el documento
        equipos.append(EquipoDTOResponse(**data))
    return equipos


def create_equipo(equipo: EquipoDTOCreate) -> EquipoDTOResponse:
    doc_ref = db.collection(collection_name).document()
    doc_ref.set(equipo.model_dump())
    return EquipoDTOResponse(id=doc_ref.id, **equipo.model_dump())


def update_equipo(id_equipo: str, equipo: Equipo):
    doc_ref = db.collection(collection_name).document(id_equipo)
    doc_ref.update(equipo.model_dump())
    return equipo.model_dump()


def delete_equipo(id_equipo: str):
    db.collection(collection_name).document(id_equipo).delete()
    return {"message": f"Equipo {id_equipo} eliminado"}


def get_equipo_by_id(id_equipo: str) -> EquipoDTOResponse | None:
    print(f"get_equipo_by_id: {id_equipo}")
    doc = db.collection(collection_name).document(id_equipo).get()
    if doc.exists:
        data = doc.to_dict()
        data["id"] = doc.id
        return EquipoDTOResponse(**data)

    return None


def get_equipo_by_nombre(name: str) -> List[EquipoDTOResponse]:
    docs = db.collection(collection_name).stream()
    filtered = [doc for doc in docs if doc.to_dict().get("nombre", "").lower() == name.lower()]

    equipos: List[EquipoDTOResponse] = []
    for doc in filtered:
        data = doc.to_dict()
        data["id"] = doc.id
        equipos.append(EquipoDTOResponse(**data))
    return equipos


def get_id_miembros(id_equipo: str) -> List[str] | None:
    from services.EmpleadoFS import get_empleados_by_equipo
    empleados = get_empleados_by_equipo(id_equipo)
    if len(empleados) == 0:
        return None

    miembros: List[str] = [empleado.id for empleado in empleados]

    return miembros


def get_nombre(id_equipo: str) -> str:
    equipo: EquipoDTOResponse = get_equipo_by_id(id_equipo)
    if equipo is None:
        raise ValueError(f"Equipo con ID {id_equipo} no encontrado")
    return equipo.nombre


def create_bulk_equipos(equipos: List[EquipoDTOCreate]) -> List[EquipoDTOResponse]:
    """    Crea múltiples equipos en una sola solicitud."""
    batch = db.batch()
    equipos_res: List[EquipoDTOResponse] = []
    for equipo in equipos:
        doc_ref = db.collection(collection_name).document()  # ID automático
        batch.set(doc_ref, equipo.model_dump())
        equipos_res.append(EquipoDTOResponse(id=doc_ref.id, **equipo.model_dump()))
    batch.commit()
    return equipos_res


def delete_all_equipos():
    batch = db.batch()
    docs = db.collection(collection_name).stream()
    for doc in docs:
        batch.delete(doc.reference)
    batch.commit()
    return {"message": "Todos los equipos han sido eliminados"}