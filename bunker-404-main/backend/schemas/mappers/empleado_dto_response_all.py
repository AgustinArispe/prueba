from typing import List

from model.Empleado import Empleado, Relacion
from schemas.EmpleadoDTO import EmpleadoDTOResponseAll, RelacionDTO, EmpleadoDTOCreate


def relacionToRelacionDTO(relacion: Relacion) -> RelacionDTO:
    """
    Convierte un objeto Relacion a RelacionDTO.

    :param relacion: Objeto Relacion a convertir.
    :return: RelacionDTO con los datos de la relacion.
    """
    return RelacionDTO(
        id_empleado=relacion.id_empleado,
        tipo_relacion=f"{relacion.tipo.lower()} : {relacion.contexto.lower()}"
    )


def empleadoTOEmpleadoDTOResponseAll(idEmpleado: str, empleado: Empleado,
                                     only_id_equipo=True) -> EmpleadoDTOResponseAll:
    """
            Convierte un objeto Empleado a EmpleadoDTOResponseAll.

            :param only_id_equipo:
            :param withEquipos:
            :param empleado:
            :param idEmpleado:

            :return EmpleadoDTOResponseAll:
            """

    # obtain equipos data

    equipos = []
    proyectos = []

    if not only_id_equipo:
        from services.EquipoFS import get_equipo_by_id
        from schemas.EquiposDTO import EquipoDTOResponse
        from services.EquipoFS import get_equipo_by_nombre
        equipo: EquipoDTOResponse | None = get_equipo_by_id(empleado.equipos_id)

        if equipo:
            equipos.append(equipo.id)
            for proyecto in equipo.proyectos:
                proyectos.append(proyecto)
    else:
        equipos = [empleado.equipos_id]

    relaciones: List[RelacionDTO] = []

    for relacion in empleado.relaciones:
        relaciones.append(relacionToRelacionDTO(relacion))

    return EmpleadoDTOResponseAll(
        id=idEmpleado,
        nombre=empleado.nombre,
        apellido=empleado.apellido,
        avatar=empleado.avatar,
        email=empleado.email,
        rol=empleado.rol,
        equipos=equipos,
        proyectos=proyectos,
        departamento=equipos[0],
        relaciones=relaciones
    )


def empleadoTOEmpleadoDTOResponseAllCreate(idEmpleado: str, empleado: EmpleadoDTOCreate,
                                     only_id_equipo=True) -> EmpleadoDTOResponseAll:
    """
            Convierte un objeto Empleado a EmpleadoDTOResponseAll.

            :param only_id_equipo:
            :param withEquipos:
            :param empleado:
            :param idEmpleado:

            :return EmpleadoDTOResponseAll:
            """

    # obtain equipos data

    equipos = []
    proyectos = []

    if not only_id_equipo:
        from services.EquipoFS import get_equipo_by_id
        from schemas.EquiposDTO import EquipoDTOResponse
        from services.EquipoFS import get_equipo_by_nombre
        equipo: EquipoDTOResponse | None = get_equipo_by_id(empleado.equipos_id)

        if equipo:
            equipos.append(equipo.id)
            for proyecto in equipo.proyectos:
                proyectos.append(proyecto)
    else:
        equipos = [empleado.equipos_id]

    relaciones: List[RelacionDTO] = []

    return EmpleadoDTOResponseAll(
        id=idEmpleado,
        nombre=empleado.nombre,
        apellido=empleado.apellido,
        avatar=empleado.avatar,
        email=empleado.email,
        rol=empleado.rol,
        equipos=equipos,
        proyectos=proyectos,
        departamento=equipos[0],
        relaciones=relaciones
    )
