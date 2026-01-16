from fastapi import APIRouter, HTTPException
from model.Equipo import Equipo
from schemas.EmpleadoDTO import EmpleadoDTOCreate, EmpleadoDTOResponseAll
from schemas.RelacionDTO import RelacionDTOCreate,RelacionDTOCreateBlunk
from services.EquipoFS import get_equipo_by_id
from model.Empleado import Empleado
from model.Empleado import Relacion
from services.EmpleadoFS import (
    get_empleado_by_id,
    get_relacion_con_empleado,
    get_empleado_by_nombre,
    get_jefe,
    get_all_empleados, create_empleado, crear_empleados_bulk, get_empleados_by_equipo,
    get_empleado_by_email as get_empleado_by_email_fn, get_id_equipo_by_empleado, delete_all_empleados,
    update_empleados_bulk, get_empleados_by_equipo,agregar_relacion_a_empleado,obtener_relaciones_de_empleado

)
from typing import List

router = APIRouter(prefix="/empleados", tags=["Empleados"])


@router.get("/", response_model=List[EmpleadoDTOResponseAll])
def read_empleados():
    empleados = get_all_empleados()
    if not empleados:
        raise HTTPException(status_code=404, detail="No se encontraron empleados")
    return empleados


@router.get("/{id_empleado}", response_model=EmpleadoDTOResponseAll)
def read_empleado(id_empleado: str):
    empleado = get_empleado_by_id(id_empleado)
    if empleado is None:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    return empleado


@router.get("/relacion/{id1}/{id2}", response_model=str)
def get_relacion(id1: str, id2: str):
    relacion = get_relacion_con_empleado(id1, id2)
    print(relacion)
    return relacion or "sin relación registrada"


@router.get("/email/{email}", response_model=EmpleadoDTOResponseAll)
def get_empleado_by_email(email: str):
    """
    Endpoint para obtener un empleado por su email.
    """
    empleado = get_empleado_by_email_fn(email)
    if empleado is None:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    return empleado


@router.get("/nombre/{nombre}", response_model=List[EmpleadoDTOResponseAll])
def get_empleados_nombre(nombre: str):
    empleados = get_empleado_by_nombre(nombre)
    if empleados == []:
        raise HTTPException(status_code=404, detail="No se encontraron empleados con ese nombre")
    else:
        return empleados


@router.get("/{id_empleado}/jefe", response_model=str)
def get_jefe_empleado(id_empleado: str):
    jefe = get_jefe(id_empleado)
    if jefe == None:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    if jefe == "NULL":
        raise HTTPException(status_code=404, detail="El empleado no pertenece a un equipo")
    return jefe


# NUEVO ENDPOINT: obtener compañeros de equipo
@router.get("/{id_empleado}/companieros", response_model=List[EmpleadoDTOResponseAll])
def get_companeros(id_empleado: str):
    """
    Devuelve los compañeros de equipo del empleado (solo equipos activos).
    """
    """
    obtengo al empleado
    """
    equipo: str | None = get_id_equipo_by_empleado(id_empleado)
    if equipo is None:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")

    """
    obtengo los equipos del empleado
    """
    companeros_ids = set()

    """
    El empleado tendria que tener un solo equipo activo
    """
    return get_empleados_by_equipo(equipo)


@router.get("/{id_empleado}/equipo", response_model=Equipo)
def get_equipo_empleado(id_empleado: str):
    empleado: EmpleadoDTOResponseAll = get_empleado_by_id(id_empleado)
    if empleado is None:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    equipo_id = empleado.equipos_id
    if not equipo_id:
        raise HTTPException(status_code=404, detail="Empleado no pertenece a ningún equipo")
    equipo = get_equipo_by_id(equipo_id)
    if equipo is None:
        raise HTTPException(status_code=404, detail="Equipo no encontrado")
    return equipo


@router.post("/", response_model=Empleado)
def post_create_empleado(empleado: EmpleadoDTOCreate):
    """
    Endpoint para crear un nuevo empleado.
    """
    # Aquí podrías agregar lógica para guardar el empleado en la base de datos
    # Por ahora, simplemente retornamos el empleado recibido

    empleado: Empleado = create_empleado(empleado)

    return empleado


@router.post("/relaciones/add_relaciones_bulk", response_model=List[EmpleadoDTOResponseAll])
def add_relaciones_bulk(relaciones: List[RelacionDTOCreateBlunk]) -> List[EmpleadoDTOResponseAll]:
    """
    Endpoint para agregar relaciones entre empleados en bulk.
    """
    return update_empleados_bulk(relaciones)


@router.delete("/", response_model=dict)
def delete_all():
    """
    Endpoint para eliminar todos los empleados.
    """
    return delete_all_empleados()


@router.post("/create_bulk", response_model=List[EmpleadoDTOResponseAll])
def post_create_empleados_bulk(empleados: List[EmpleadoDTOCreate]) -> List[EmpleadoDTOResponseAll]:
    """
    Endpoint para crear múltiples empleados en bulk.
    """
    if not empleados:
        raise HTTPException(status_code=400, detail="La lista de empleados no puede estar vacía")

    empleados_creados = crear_empleados_bulk(empleados)

    if not empleados_creados:
        raise HTTPException(status_code=500, detail="Error al crear los empleados")

    return empleados_creados

@router.patch("/{id_empleado}/relacion")
def patch_agregar_relacion(id_empleado: str, relacion: RelacionDTOCreate):
    return agregar_relacion_a_empleado(id_empleado, relacion)

@router.get("/{id_empleado}/relaciones", response_model=List[Relacion])
def get_relaciones_empleado(id_empleado: str):
    return obtener_relaciones_de_empleado(id_empleado)

