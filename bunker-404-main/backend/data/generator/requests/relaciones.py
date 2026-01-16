from typing import List

import requests
from faker import Faker

from data.generator.constants import URL
from data.generator.requests.empleados import generar_archivo_json_empleados
from schemas.EmpleadoDTO import EmpleadoDTOResponseAll, RelacionDTO
from schemas.RelacionDTO import RelacionDTOCreateBlunk

faker = Faker("es_ES")

URL_CREATE_BULK = f"{URL}/empleados/relaciones/add_relaciones_bulk"


def cargar_relaciones() -> List[EmpleadoDTOResponseAll]:
    from data.generator.generar_relaciones_base import generar_relaciones
    from data.generator.requests.empleados import get_empleados
    empleados: List[EmpleadoDTOResponseAll] = get_empleados()

    relaciones: List[RelacionDTOCreateBlunk] = generar_relaciones(empleados)
    payload = [relacion.model_dump() for relacion in relaciones]

    response = requests.post(URL_CREATE_BULK, json=payload)

    empleados_response: List[EmpleadoDTOResponseAll] = [EmpleadoDTOResponseAll(**item) for item in response.json()]

    """
    empleados_response = empleados

    # generate map with relaciones by relaciones id_origin
    # relaciones_map = {empleado.id: [] for empleado in empleados}

    relaciones_map = {}
    for relacion in relaciones:
        id_empleado_origen = relacion.id_empleado_origen
        relaciones_map[id_empleado_origen] = relacion

    # Add relaciones to empleados
    for empleado in empleados_response:
        if empleado.id in relaciones_map:

            empleado.relaciones = [
                RelacionDTO(
                    id_empleado=relacion.id_empleado,
                    tipo_relacion=relacion.tipo + " : " + relacion.contexto
                ) for relacion in relaciones_map[empleado.id].relacion
            ]

        else:
            empleado.relaciones = []
    """

    generar_archivo_json_empleados(empleados_response)
    return empleados_response