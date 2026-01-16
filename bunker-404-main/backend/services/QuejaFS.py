from typing import List

from google.cloud.firestore_v1 import FieldFilter

from config.firebase_config import get_db
from model.Queja_Clase import Queja

collection_name = "quejas"
db = get_db()


def create_queja(queja: Queja):
    doc_ref = db.collection(collection_name).document()
    doc_ref.set(queja.model_dump(exclude={"id"}))
    queja.id = doc_ref.id
    return queja


def get_all_quejas():
    quejas = []
    docs = db.collection(collection_name).stream()
    for d in docs:
        data = d.to_dict()
        data["id"] = d.id
        quejas.append(Queja(**data))
    return quejas


def get_queja_by_id(queja_id: str):
    doc = db.collection(collection_name).document(queja_id).get()
    if not doc.exists:
        return None
    data = doc.to_dict()
    data["id"] = doc.id  # Reasignás el ID desde el documento
    return Queja(**data)
    # return Queja(id=doc.id, **doc.to_dict())


def get_quejas_between_empleados(id_1: str, id_2: str):
    quejas = []
    seen_ids = set()

    q1 = db.collection(collection_name).where(
        filter=FieldFilter("remitente", "==", id_1)
    ).where(
        filter=FieldFilter("destinatario", "==", id_2)
    ).stream()
    q2 = db.collection(collection_name).where(
        filter=FieldFilter("remitente", "==", id_2)
    ).where(
        filter=FieldFilter("destinatario", "==", id_1)
    ).stream()

    for q in list(q1) + list(q2):
        data = q.to_dict()
        data["id"] = q.id
        if data["id"] not in seen_ids:
            seen_ids.add(data["id"])
            quejas.append(Queja(**data))

    return quejas


def create_bulk_quejas(quejas: List[Queja]) -> List[Queja]:
    batch = db.batch()
    quejas_created = []
    for queja in quejas:
        doc_ref = db.collection(collection_name).document()
        batch.set(doc_ref, queja.model_dump(exclude={"id"}))
        queja.id = doc_ref.id
        quejas_created.append(queja)
    batch.commit()
    return quejas_created


def delete_all_quejas():
    batch = db.batch()
    docs = db.collection(collection_name).stream()
    for doc in docs:
        batch.delete(doc.reference)
    batch.commit()
    return {"message": "Todas las quejas han sido eliminadas."}
