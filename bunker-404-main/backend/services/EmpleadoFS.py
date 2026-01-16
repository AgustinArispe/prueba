from typing import List, Optional

from config.firebase_config import get_db
from model.Empleado import Empleado, Relacion
from schemas.EmpleadoDTO import EmpleadoDTOCreate, EmpleadoDTOResponseAll
from fastapi import HTTPException

from schemas.EquiposDTO import EquipoDTOResponse
from schemas.RelacionDTO import RelacionDTOCreateBlunk
from schemas.mappers.empleado_dto_response_all import empleadoTOEmpleadoDTOResponseAll, \
    empleadoTOEmpleadoDTOResponseAllCreate
from schemas.RelacionDTO import RelacionDTOCreateBlunk,RelacionDTOCreate
from schemas.mappers.empleado_dto_response_all import empleadoTOEmpleadoDTOResponseAll

collection_name = "empleados"
db = get_db()


def get_empleado_by_id(id_empleado: str) -> EmpleadoDTOResponseAll | None:
    doc = db.collection(collection_name).document(id_empleado).get()
    if doc.exists:
        # return Empleado(id=doc.id, **doc.to_dict())
        data = doc.to_dict()

        return empleadoTOEmpleadoDTOResponseAll(doc.id, Empleado(**data), only_id_equipo=False)
    return None


def get_id_equipo_by_empleado(id_empleado: str) -> str | None:
    doc = db.collection(collection_name).document(id_empleado).get()
    if not doc.exists:
        return None
    data = doc.to_dict()
    return data.get("equipos_id", None)


def get_all_empleados() -> List[EmpleadoDTOResponseAll]:
    empleados = []
    docs = db.collection(collection_name).stream()
    for doc in docs:
        data = doc.to_dict()
        empleados.append(empleadoTOEmpleadoDTOResponseAll(doc.id, Empleado(**data)))

    return empleados


def get_relacion_con_empleado(id_empleado_1: str, id_empleado_2: str) -> Optional[str]:
    doc = db.collection(collection_name).document(id_empleado_1).get()
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    data = doc.to_dict()
    relaciones = data.get("relaciones", [])

    for relacion in relaciones:
        if relacion.get("id_empleado") == id_empleado_2:
            return relacion.get("tipo") + " : " + relacion.get("contexto")
    raise HTTPException(status_code=404, detail="No se encontro relacion entre los empleados")


def get_empleado_by_nombre(name: str) -> List[EmpleadoDTOResponseAll]:
    empleados: List[EmpleadoDTOResponseAll] = []
    docs = db.collection(collection_name).where("nombre", "==", name).stream()
    for doc in docs:
        data = doc.to_dict()
        data["id"] = doc.id
        empleados.append(empleadoTOEmpleadoDTOResponseAll(doc.id, Empleado(**data), only_id_equipo=False))
    return empleados


def get_jefe(id_empleado: str) -> str | None:
    doc = db.collection(collection_name).document(id_empleado).get()
    if not doc.exists:
        return None
    data = doc.to_dict()
    id_equipo = data.get("equipos_id", None)

    if not id_equipo:
        return "NULL"

    doc_equipo = db.collection("equipos").document(id_equipo).get()
    if not doc_equipo.exists:
        return "NULL"
    data_equipo = doc_equipo.to_dict()
    return data_equipo.get("lider")


def get_equipo(id_empleado: str) -> EquipoDTOResponse | None | str:
    from services.EquipoFS import get_equipo_by_id
    doc = db.collection(collection_name).document(id_empleado).get()
    if not doc.exists:
        return None
    data = doc.to_dict()
    equipos = data.get("equipos_id", None)
    if not equipos:
        return "NULL"
    return get_equipo_by_id(equipos)


def get_empleados_by_equipo(id_equipo: str) -> List[EmpleadoDTOResponseAll]:
    empleados = []
    docs = db.collection(collection_name).where("equipos_id", "==", id_equipo).stream()
    for doc in docs:
        data = doc.to_dict()
        data["id"] = doc.id
        empleados.append(empleadoTOEmpleadoDTOResponseAll(doc.id, Empleado(**data)))
    return empleados


def create_empleado(empleado: EmpleadoDTOCreate):
    doc_ref = db.collection(collection_name).document()
    new_empleado = Empleado(
        nombre=empleado.nombre,
        apellido=empleado.apellido,
        avatar=empleado.avatar,
        email=empleado.email,
        rol=empleado.rol,
        equipos_id=empleado.equipos_id,
        relaciones=[]
    )
    doc_ref.set(new_empleado.model_dump())

    return EmpleadoDTOResponseAll(
        id=doc_ref.id,
        nombre=new_empleado.nombre,
        apellido=new_empleado.apellido,
        avatar=new_empleado.avatar,
        email=new_empleado.email,
        rol=new_empleado.rol,
        equipos=[new_empleado.equipos_id],
        relaciones=new_empleado.relaciones
    )


### TODO: CARGAR DATA

def crear_empleados_bulk(empleados: List[EmpleadoDTOCreate]) -> List[EmpleadoDTOResponseAll]:
    batch = db.batch()
    empleados_response = []
    for empleado in empleados:
        doc_ref = db.collection(collection_name).document()  # ID automático
        batch.set(doc_ref, empleado.model_dump())
    batch.commit()
    return get_all_empleados()


def delete_all_empleados() -> dict:
    batch = db.batch()
    collection = db.collection(collection_name)
    docs = collection.stream()
    for doc in docs:
        batch.delete(doc.reference)
    batch.commit()
    return {"mensaje": "Todos los empleados han sido eliminados"}


def update_empleados_bulk(empleados_relaciones: List[RelacionDTOCreateBlunk]):
    batch = db.batch()
    collection = db.collection(collection_name)

    for blunk in empleados_relaciones:
        origen_ref = collection.document(blunk.id_empleado_origen)
        origen_doc = origen_ref.get()

        if not origen_doc.exists:
            raise HTTPException(status_code=404, detail=f"Empleado {blunk.id_empleado_origen} no encontrado")

        origen_data = origen_doc.to_dict()
        relaciones = origen_data.get("relaciones", [])

        for relacion in blunk.relacion:
            # Verificamos si ya existe la relación
            if not any(rel["id_empleado"] == relacion.id_empleado for rel in relaciones):
                print(f"Agregando relación de {blunk.id_empleado_origen} a {relacion.id_empleado}")
                nueva_relacion = Relacion(
                    id_empleado=relacion.id_empleado,
                    tipo=relacion.tipo,
                    contexto=relacion.contexto
                )
                relaciones.append(nueva_relacion.model_dump())

        batch.update(origen_ref, {"relaciones": relaciones})

    batch.commit()
    return get_all_empleados()

def get_empleado_by_email(email: str) -> EmpleadoDTOResponseAll | None:
    docs = db.collection(collection_name).where("email", "==", email).stream()
    for doc in docs:
        data = doc.to_dict()
        data["id"] = doc.id
        return empleadoTOEmpleadoDTOResponseAll(doc.id, Empleado(**data), only_id_equipo=False)
    return None


def agregar_relacion_a_empleado(id_empleado_origen: str, relacion: RelacionDTOCreate):
    empleado_ref = db.collection(collection_name).document(id_empleado_origen)
    empleado_doc = empleado_ref.get()

    if not empleado_doc.exists:
        raise HTTPException(status_code=404, detail="Empleado origen no encontrado")

    data = empleado_doc.to_dict()
    relaciones = data.get("relaciones", [])

    existe_relacion = any(
        r.get("id_empleado") == relacion.id_empleado for r in relaciones
    )

    if existe_relacion:
        raise HTTPException(status_code=400, detail=f"El empleado {id_empleado_origen} ya tiene una relacion con el empleado {relacion.id_empleado}")

    nueva_relacion = {
        "id_empleado": relacion.id_empleado,
        "tipo": relacion.tipo,
        "contexto": relacion.contexto
    }

    relaciones.append(nueva_relacion)

    empleado_ref.update({"relaciones": relaciones})

    return {"mensaje": "Relación agregada correctamente"}

def obtener_relaciones_de_empleado(id_empleado: str) -> List[Relacion]:
    empleado_doc = db.collection(collection_name).document(id_empleado).get()

    if not empleado_doc.exists:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")

    data = empleado_doc.to_dict()
    relaciones_data = data.get("relaciones", [])

    relaciones_result = []
    for relacion in relaciones_data:
        relaciones_result.append(Relacion(**relacion))
    return relaciones_result

