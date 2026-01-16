from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from uuid import uuid4

router = APIRouter(prefix="/relaciones", tags=["Relaciones"])

# Modelos Pydantic
class Relacion(BaseModel):
    id_empleado: str
    tipo_relacion: str

class Empleado(BaseModel):
    id: str
    nombre: str
    apellido: str
    avatar: str
    email: str
    rol: str
    equipos: List[str]
    proyectos: List[str]
    departamento: str
    relaciones: List[Relacion] = []

# Almacenamiento en memoria
empleados_db: Dict[str, Empleado] = {}

# Endpoint para registrar o actualizar una relación
class RelacionInput(BaseModel):
    origen_id: str
    destino_id: str
    tipo_relacion: str

@router.post("/")
def reportar_relacion(data: RelacionInput):
    origen = empleados_db.get(data.origen_id)
    destino = empleados_db.get(data.destino_id)

    if not origen or not destino:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")

    # Ver si ya existe la relación
    ya_existe = any(
        rel.id_empleado == data.destino_id for rel in origen.relaciones
    )

    if not ya_existe:
        origen.relaciones.append(
            Relacion(id_empleado=data.destino_id, tipo_relacion=data.tipo_relacion)
        )

    return {"mensaje": f"[MOCK] Relación registrada entre {origen.nombre} y {destino.nombre}"}

@router.get("/{origen_id}/{destino_id}")
def obtener_relacion(origen_id: str, destino_id: str):
    origen = empleados_db.get(origen_id)
    if not origen:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")

    relacion = next(
        (rel for rel in origen.relaciones if rel.id_empleado == destino_id),
        None
    )

    if relacion:
        return relacion
    return {"mensaje": "[MOCK] No se encontró una relación registrada"}

# Endpoint opcional para poblar empleados de prueba
@router.post("/mock_empleados/")
def cargar_mock_empleados():
    empleados_db.clear()

    empleados_db["e1"] = Empleado(
        id="e1",
        nombre="Ana",
        apellido="García",
        avatar="ana.png",
        email="ana@example.com",
        rol="Desarrolladora",
        equipos=["Backend"],
        proyectos=["Intranet"],
        departamento="IT"
    )
    empleados_db["e2"] = Empleado(
        id="e2",
        nombre="Juan",
        apellido="Pérez",
        avatar="juan.png",
        email="juan@example.com",
        rol="QA",
        equipos=["QA"],
        proyectos=["Intranet"],
        departamento="IT"
    )

    return {"mensaje": "[MOCK] Empleados de prueba cargados"}