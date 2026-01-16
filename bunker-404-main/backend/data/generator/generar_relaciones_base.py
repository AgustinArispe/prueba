from typing import List

from faker.generator import random

from data.generator.constants import PROBABILIDAD_RELACION_MISMO_EQUIPO, \
    PROBABILIDAD_RELACION_DIFERENTE_EQUIPO, CATEGORIAS_RELACIONES
from schemas.EmpleadoDTO import EmpleadoDTOCreate, EmpleadoDTOResponseAll
from schemas.RelacionDTO import RelacionDTOCreate, RelacionDTOCreateBlunk


def generar_relaciones(empleados: List[EmpleadoDTOResponseAll]) -> List[RelacionDTOCreateBlunk]:
    """
    Genera emociones para los empleados basándose en sus roles y relaciones.

    Args:
        empleados (List[EmpleadoDTOCreate]): Lista de empleados a los que se les asignarán emociones.

    Returns:
        List[EmpleadoDTOCreate]: Lista de empleados con emociones asignadas.
    """

    emociones: List[RelacionDTOCreateBlunk] = []

    for empleado in empleados:
        # Inicializar la lista de emociones para el empleado
        emociones_empleado = RelacionDTOCreateBlunk(id_empleado_origen=empleado.id, relacion=[])

        # Asignar emociones basadas en las relaciones del empleado
        for empleadoRelaciones in empleados:
            if empleadoRelaciones.id == empleado.id:
                continue

            probabilidad_relacion = 0
            if empleadoRelaciones.equipos[0] == empleado.equipos[0]:
                probabilidad_relacion = PROBABILIDAD_RELACION_MISMO_EQUIPO
            else:
                probabilidad_relacion = PROBABILIDAD_RELACION_DIFERENTE_EQUIPO

            # generar un numero aleatorio entre 0 y 1
            tiene_relacion = random.random()
            if tiene_relacion < probabilidad_relacion:
                categoria_relacion = random.choice(list(CATEGORIAS_RELACIONES.keys()))
                descripcion_relacion = CATEGORIAS_RELACIONES[categoria_relacion]

                relacion = RelacionDTOCreate(
                    id_empleado=empleadoRelaciones.id,
                    tipo=categoria_relacion,
                    contexto=random.choice(descripcion_relacion)
                )
                emociones_empleado.relacion.append(relacion)

        # Agregar las emociones del empleado a la lista total
        emociones.append(emociones_empleado)

    return emociones