import json
import requests
from typing import List

from faker import Faker

from data.generator.constants import URL
from schemas.EmpleadoDTO import EmpleadoDTOResponseAll, EmpleadoDTOCreate

faker = Faker("es_ES")

URL_CREATE_BULK = f"{URL}/empleados/create_bulk"
URL_GET_EMPLEADOS = f"{URL}/empleados"


def cargar_empleados():
    from data.generator.generar_empleados_base import generar_empleados
    empleados_create: List[EmpleadoDTOCreate] = generar_empleados()
    empleados_json = [empleado.model_dump() for empleado in empleados_create]
    response = requests.post(URL_CREATE_BULK, json=empleados_json)
    empleados_response: List[EmpleadoDTOResponseAll] = [EmpleadoDTOResponseAll(**item) for item in response.json()]
    """
    empleados_response: List[EmpleadoDTOResponseAll] = []
    for empleado_create in empleados_create:
        data = empleado_create.model_dump()
        data["equipos"] = [data["equipos_id"] if "equipos_id" in data else []]
        data.pop("equipos_id", None)

        new_empleado = EmpleadoDTOResponseAll(
            id=faker.uuid4(),
            nombre=data["nombre"],
            apellido=data["apellido"],
            avatar=data["avatar"],
            email=data["email"],
            rol=data["rol"],
            equipos=data["equipos"],
            proyectos=[],
            departamento=data["equipos"][0] if data["equipos"] else "",
            relaciones=[]
        )
        empleados_response.append(new_empleado)
        
    """

    generar_archivo_json_empleados(empleados_response)
    return empleados_response


def generar_archivo_json_empleados(empleados: List[EmpleadoDTOResponseAll]) -> str:
    empleados_data = [empleado.model_dump() for empleado in empleados]

    with open("../../data_generated/empleados.json", "w", encoding="utf-8") as f:
        json.dump({"empleados": empleados_data}, f, ensure_ascii=False, indent=4)

    return "empleados.json"


def get_empleados():
    """
    Obtiene los empleados desde el archivo JSON generado.
    """
    response = requests.get(URL_GET_EMPLEADOS)
    if response.status_code == 200:
        empleados_data = response.json()
        empleados = [EmpleadoDTOResponseAll(**empleado) for empleado in empleados_data]
        return empleados
    else:
        raise Exception(f"Error al obtener los equipos: {response.status_code} - {response.text}")
