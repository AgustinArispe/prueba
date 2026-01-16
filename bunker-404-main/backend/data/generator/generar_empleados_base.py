from typing import List
from faker.generator import random
from faker import Faker

from data.generator.providers.proyectos import ProjectNameProvider
from schemas.EmpleadoDTO import EmpleadoDTOCreate

from data.generator.constants import CANTIDAD_EQUIPOS_GENERAR, ROLES_RRHH, \
    ROLES_SCRUM
from schemas.EquiposDTO import EquipoDTOCreate

fake = Faker('es_ES')
fake.add_provider(ProjectNameProvider)


def generate_equipos() -> List[EquipoDTOCreate]:
    equipos: List[EquipoDTOCreate] = [
        EquipoDTOCreate(
            nombre="RRHH",
            lider=fake.first_name() + " " + fake.last_name(),
            proyectos=[fake.project_name() for _ in range(0, random.randint(1, 3))],
            activo=True,
            fechaCreacion=fake.date_time_this_decade()
        )
    ]

    for i in range(0, CANTIDAD_EQUIPOS_GENERAR):
        equipo = EquipoDTOCreate(
            nombre=f"Equipo_{i + 1}",
            lider=fake.first_name() + " " + fake.last_name(),
            proyectos=[fake.project_name() for _ in range(0, random.randint(1, 3))],
            activo=True,
            fechaCreacion=fake.date_time_this_decade()
        )
        equipos.append(equipo)
    return equipos


def generar_empleados() -> List[EmpleadoDTOCreate]:
    from data.generator.requests.equipos import get_equipos
    equipos = get_equipos()

    rrhh_equipo_id = ""
    for equipo in equipos:
        if equipo.nombre == "RRHH":
            rrhh_equipo_id = equipo.id
            equipos.remove(equipo)
            break

    empleados_create: List[EmpleadoDTOCreate] = []
    # Generar empleados de RRHH
    for i in range(0, len(ROLES_RRHH)):
        empleado = EmpleadoDTOCreate(
            nombre=fake.first_name(),
            apellido=fake.last_name(),
            avatar=fake.image_url(),
            email=fake.email(),
            rol=ROLES_RRHH[i],
            equipos_id=rrhh_equipo_id
        )
        empleados_create.append(empleado)

    # Generar empleados de equipos ágiles
    for equipo in equipos:
        for j in range(0, len(ROLES_SCRUM)):
            empleado = EmpleadoDTOCreate(
                nombre=fake.first_name(),
                apellido=fake.last_name(),
                avatar=fake.image_url(),
                email=fake.email(),
                rol=ROLES_SCRUM[j],
                equipos_id=equipo.id
            )
            empleados_create.append(empleado)

    return empleados_create
