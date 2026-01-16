URL = "http://localhost:8000"

CANTIDAD_EMPLEADOS_GENERAR = 50

ROLES_RRHH = ['Jefe de RRHH', 'Analista Senior de RRHH', 'Analista de RRHH', 'Analista de RRHH',
              'Especialista en Clima Laboral']
ROLES_SCRUM = ['Scrum Master', 'Product Owner', 'Desarrollador', 'Desarrollador', 'Desarrollador', 'Desarrollador', 'Desarrollador',
               'Tester', 'Tester', 'UX Designer']

CANTIDAD_EQUIPOS_GENERAR = int(CANTIDAD_EMPLEADOS_GENERAR / len(ROLES_SCRUM))

PROBABILIDAD_RELACION_MISMO_EQUIPO = 0.8
PROBABILIDAD_RELACION_DIFERENTE_EQUIPO = 0.35

CATEGORIAS_RELACIONES = {
    # Relaciones Neutrales: "Profesional"
    "Profesional": [
        "No han tenido conflictos ni interacciones significativas.",
        "Colaboran ocasionalmente en proyectos transversales.",
        "Mantienen una comunicación profesional y cordial.",
        "Comparten información relevante de manera puntual.",
        "Asisten a reuniones conjuntas sin inconvenientes.",
        "Respetan los roles y responsabilidades de cada uno.",
        "No hay favoritismos ni preferencias en las interacciones.",
        "No se involucran en chismes o rumores del equipo.",
        "No se critican abiertamente en reuniones.",
        "No se generan tensiones ni malentendidos.",
        "No se realizan comentarios negativos sobre el trabajo del otro.",
        "No se involucran en actividades sociales fuera del trabajo.",
    ],
    # Relaciones Negativas: "Mala"
    "Mala": [
        "Han tenido conflictos frecuentes en el pasado.",
        "No colaboran en proyectos conjuntos.",
        "Mantienen una comunicación tensa y poco cordial.",
        "Han tenido muchas reuniones con RRHH por conflictos.",
        "No comparten información relevante.",
        "No respetan los roles y responsabilidades de cada uno.",
        "Se critican abiertamente en reuniones.",
        "Se involucran en chismes o rumores del equipo.",
        "Se generan tensiones y malentendidos frecuentes."
    ],
    # Relaciones Positivas "Buena"
    "Buena": [
        "Han colaborado en varios proyectos exitosos.",
        "Mantienen una comunicación fluida y cordial.",
        "Son amigos fuera del trabajo.",
        "Comparten información relevante de manera proactiva.",
        "Asisten a reuniones conjuntas con buena disposición.",
        "Respetan los roles y responsabilidades de cada uno.",
        "Se apoyan mutuamente en sus tareas diarias.",
        "Comparten logros y celebran éxitos juntos.",
        "Se involucran en actividades sociales del equipo.",
        "Se critican constructivamente para mejorar.",
        "Se involucran en actividades sociales fuera del trabajo."
    ]
}

probabilidad_equitativa_por_categoria = 1 / len(CATEGORIAS_RELACIONES)



CATEGORIAS_QUEJAS = {
    "Falta de colaboración": [
        "No colabora en las tareas del equipo.",
        "Evita asumir responsabilidades durante los sprints.",
        "No responde los mensajes en los canales oficiales.",
        "No participa en las reuniones de planificación.",
        "No ayuda a sus compañeros cuando lo necesitan.",
        "No respeta los plazos establecidos por el equipo.",
    ],
    "Acoso": [
        "Hace comentarios inapropiados frente al equipo.",
        "Se dirige a mí con tono agresivo constantemente.",
        "Realiza insinuaciones fuera de lugar en el trabajo.",
        "Me interrumpe constantemente en las reuniones.",
        "Hace comentarios despectivos sobre mi trabajo.",
        "Ignora mis opiniones en las discusiones del equipo.",
        "Me hace sentir incómodo con sus actitudes.",
    ],
    "Favoritismo": [
        "El líder asigna tareas importantes siempre al mismo miembro.",
        "No se reconocen mis aportes, solo los del mismo compañero.",
        "Existe un trato preferencial hacia un grupo reducido.",
        "El Scrum Master toma decisiones que benefician a un solo miembro.",
        "El PO prioriza las tareas de un miembro sobre las de los demás.",
        "El equipo no valora mis contribuciones al proyecto.",
        "El líder del equipo ignora mis sugerencias.",
    ],
    "Falta de comunicación": [
        "No informa los avances en las dailys.",
        "Cambia decisiones sin consultar al equipo.",
        "Ignora los acuerdos establecidos en el equipo.",
        "No responde a los correos electrónicos importantes.",
        "No comparte información relevante sobre el proyecto.",
        "No comunica los cambios en las prioridades del sprint.",
        "No participa en las reuniones de retrospectiva.",
    ],
    "Problemas de liderazgo": [
        "El Scrum Master impone decisiones sin consenso.",
        "No se respetan los principios ágiles en el equipo.",
        "El PO modifica prioridades sin consultar a nadie.",
        "El líder del equipo no escucha las preocupaciones de los miembros.",
        "El Scrum Master no facilita las reuniones adecuadamente.",
        "El PO no proporciona la visión clara del producto.",
        "El líder del equipo no fomenta un ambiente de confianza.",
        "El Scrum Master no apoya al equipo en la resolución de conflictos.",
    ],
}

EMOCIONES_POR_CATEGORIA = {
    "Falta de colaboración": ["frustración", "desánimo", "aburrimiento", "enfado", "desmotivación", "tristeza", "confusión", "molestia", "agobio"],
    "Acoso": ["enojo", "miedo", "incomodidad", "ansiedad", "frustración", "tristeza", "vergüenza", "humillación"],
    "Favoritismo": ["resentimiento", "tristeza", "frustración", "envidia", "desmotivación", "confusión", "molestia"],
    "Falta de comunicación": ["confusión", "molestia", "frustración", "desánimo", "agobio", "inseguridad", "desconfianza"],
    "Problemas de liderazgo": ["desmotivación", "tensión", "frustración", "confusión", "desánimo", "inseguridad", "desconfianza", "aburrimiento"],
}
