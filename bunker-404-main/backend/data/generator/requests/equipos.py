import json
import requests
from typing import List

from faker import Faker

from data.generator.generar_empleados_base import generate_equipos
from schemas.EquiposDTO import EquipoDTOResponse

URL = "http://localhost:8000"
URL_CREATE_BULK = f"{URL}/equipos/create_bulk"
URL_GET_EQUIPOS = f"{URL}/equipos"

faker = Faker()


def cargar_equipos() -> List[EquipoDTOResponse]:
    equipos = generate_equipos()

    payload = [equipo.model_dump(mode="json") for equipo in equipos]
    json.dumps(payload)  # Esto ahora sí funciona

    response = requests.post(URL_CREATE_BULK, json=payload)
    equipos_response: List[EquipoDTOResponse] = [EquipoDTOResponse(**item) for item in response.json()]
    # equipos_response = [EquipoDTOResponse(id=faker.uuid4(), **equipo.model_dump()) for equipo in equipos]
    generar_archivo_json_equipos(equipos_response)
    return equipos_response


def generar_archivo_json_equipos(equipos: List[EquipoDTOResponse]) -> str:
    equipos_data = [equipo.model_dump() for equipo in equipos]

    # Convertir los objetos a un formato serializable
    for equipo in equipos_data:
        equipo["fechaCreacion"] = equipo["fechaCreacion"].isoformat()  # Convertir a string ISO

    with open("../../data_generated/equipos.json", "w", encoding="utf-8") as f:
        json.dump({"equipos": equipos_data}, f, ensure_ascii=False, indent=4)

    return "equipos.json"


def get_equipos() -> List[EquipoDTOResponse]:
    """
    Obtiene los equipos del servidor y los devuelve como una lista de objetos EquipoDTOResponse.
    :return: List[EquipoDTOResponse] - Lista de equipos obtenidos del servidor.
    """
    response = requests.get(URL_GET_EQUIPOS)
    if response.status_code == 200:
        equipos_data = response.json()
        equipos = [EquipoDTOResponse(**equipo) for equipo in equipos_data]
        return equipos
    else:
        raise Exception(f"Error al obtener los equipos: {response.status_code} - {response.text}")