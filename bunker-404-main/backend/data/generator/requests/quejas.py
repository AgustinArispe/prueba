import json
import requests
from typing import List

from faker import Faker

from data.generator.constants import URL
from data.generator.generar_quejas_base import generate_quejas
from model.Queja_Clase import Queja

faker = Faker("es_ES")

URL_CREATE_BULK = f"{URL}/quejas/create_bulk"


def generar_archivo_json_quejas(quejas_response: List[Queja]):
    quejas_data = [queja.model_dump() for queja in quejas_response]

    with open("../../data_generated/quejas.json", "w", encoding="utf-8") as f:
        json.dump({"quejas": quejas_data}, f, ensure_ascii=False, indent=4)

    return "quejas.json"

def cargar_quejas() -> List[Queja]:
    quejas: List[Queja] = generate_quejas()

    payload = [queja.model_dump() for queja in quejas]
    response = requests.post(URL_CREATE_BULK, json=payload)
    if response.status_code == 200:
        print("Quejas cargadas correctamente.")
    else:
        print(f"Error al cargar quejas: {response.status_code} - {response.text}")

    quejas_response: List[Queja] = [Queja(**item) for item in response.json()]


    # Simulate response
    # quejas_response = [Queja(**queja.model_dump()) for queja in quejas]
    generar_archivo_json_quejas(quejas_response)
    return quejas_response


cargar_quejas()