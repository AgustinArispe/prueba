from typing import List
from faker.generator import random
from faker import Faker

from data.generator.constants import CATEGORIAS_QUEJAS, EMOCIONES_POR_CATEGORIA
from model.Empleado import Empleado
from model.Queja_Clase import Queja
from schemas.EmpleadoDTO import EmpleadoDTOResponseAll

fake = Faker('es_ES')


def generate_quejas() -> List[Queja]:
    from data.generator.requests.empleados import get_empleados

    empleados = get_empleados()
    quejas: List[Queja] = []

    for empleado in empleados:
        for relacion in empleado.relaciones:
            ## if incluye mala
            if "mala" in relacion.tipo_relacion.lower():
                hacer_queja = 1

                while hacer_queja > 0.4:
                    quejas_existentes = set()

                    # convert categorias_quejas to list
                    categorias_keys = list(CATEGORIAS_QUEJAS.keys())

                    categoria_keys_elegida = random.choice(categorias_keys)
                    texto_queja_elegido = random.choice(CATEGORIAS_QUEJAS[categoria_keys_elegida])

                    while texto_queja_elegido is quejas_existentes:
                        categoria_keys_elegida = random.choice(categorias_keys)
                        texto_queja_elegido = random.choice(CATEGORIAS_QUEJAS[categoria_keys_elegida])

                    emociones_detectadas: List[str] = []
                    for emocion in EMOCIONES_POR_CATEGORIA[categoria_keys_elegida]:
                        if random.random() < 0.5:
                            emociones_detectadas.append(emocion)

                    if len(emociones_detectadas) == 0:
                        emociones_detectadas.append(random.choice(EMOCIONES_POR_CATEGORIA[categoria_keys_elegida]))

                    queja = Queja(
                        id=fake.uuid4(),
                        remitente=empleado.id,
                        destinatario=relacion.id_empleado,
                        texto=texto_queja_elegido,
                        tipo=categoria_keys_elegida,
                        emociones=emociones_detectadas,
                        nombres_mencionados=[empleado.nombre],
                        fecha_creacion=str(fake.date_this_year()),
                    )

                    quejas.append(queja)
                    hacer_queja = random.random()

    return quejas