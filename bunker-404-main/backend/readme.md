# 🖥️ Backend – Agente Conversacional RRHH

![FastAPI](https://img.shields.io/badge/Framework-FastAPI-blue)  
![Firestore](https://img.shields.io/badge/BD-Firestore-yellow)  
![Python](https://img.shields.io/badge/Python-3.10%2B-green)

> **Servicio RESTful en FastAPI para gestionar empleados, conversaciones, quejas y relaciones laborales.**  
> Se conecta al agente Python (Gemini 2.0 + LangChain) y al frontend (Next.js / React Native) mediante endpoints HTTP.  
> Todos los datos se almacenan en Google Cloud Firestore (NoSQL).

---

## 🔎 Descripción General

El **backend** es un servicio RESTful construido con **FastAPI** que:

- Recibe llamadas del **frontend** (Next.js / React Native) y del **agent** (Python).  
- Gestiona CRUD de **empleados** y su información en Firestore.  
- Guarda el historial de **conversaciones** (mensajes de usuarios y respuestas del agente).  
- Almacena la información estructurada de **quejas** extraídas por el agente.  
- Registra las **relaciones** (conflictos) entre dos empleados cuando una queja lo implique.  
- Expone endpoints seguros (prepárate para agregar JWT en el futuro) para administración de datos.

Toda la lógica de acceso a Firestore se encuentra en la carpeta `crud/`, los modelos Pydantic en `model/` y los routers en `api/`.

---

## ⭐ Características Clave

- 🚀 **FastAPI** + Uvicorn para alta performance y recarga automática en desarrollo.  
- ☁️ **Google Cloud Firestore** como base de datos NoSQL escalable.  
- 🔄 **CRUD completo** para Entidades:  
  - **Empleado**: Crear, leer, actualizar y eliminar.  
  - **Conversación**: Crear nueva conversación, agregar mensajes y recuperar historial.  
  - **Queja**: Insertar / actualizar JSON de queja extraído por el agente.  
  - **Relaciones**: Registrar enlaces “remitente → destinatario” según conflictos detectados.  
- 🔑 **Variables de entorno** para proteger credenciales:  
  - `FIRESTORE_PROJECT_ID`  
  - `FIRESTORE_CREDENTIALS` (ruta al JSON de credenciales)  
  - `SECRET_KEY` (para JWT en el futuro)  
- 🧩 **Modularidad**:  
  - `crud/` contiene todas las funciones de acceso a Firestore.  
  - `model/` define los schemas Pydantic de request/response.  
  - `api/` define routers y endpoints organizados por entidad.  
- 📈 **Escalabilidad**: Fácilmente integrable con un agente Python (via HTTP) y un frontend separado.

---

## 🛠️ Stack Tecnológico

| Capa            | Tecnología / Librerías                                    |
|-----------------|-----------------------------------------------------------|
| **Lenguaje**    | Python 3.10+                                              |
| **Framework**   | FastAPI                                                   |
| **Servidor**    | Uvicorn                                                   |
| **BD**          | Google Cloud Firestore (Python SDK)                       |
| **Validación**  | Pydantic                                                  |
| **Env Variables** | python-dotenv                                            |
| **Autenticación** | python-jose, passlib  (para implementación futura JWT)  |

---

## 📁 Estructura del Proyecto

```bash
backend/
├── .env                       # Variables de entorno: FIRESTORE_PROJECT_ID, FIRESTORE_CREDENTIALS, SECRET_KEY
├── main.py                    # Entry point FastAPI
├── requirements.txt           # Dependencias del backend
│
├── crud/                      # Funciones CRUD que interactúan con Firestore
│   ├── Empleado.py            # CRUD de la colección 'employees'
│   ├── Conversaciones.py      # CRUD de mensajes en 'conversations'
│   ├── Queja.py               # Operaciones de inserción/actualización en 'complaints'
│   └── Relationships.py       # Registro de relaciones entre empleados
│
├── db/                        # Inicialización y configuración de Firestore (comentado)
│   └── firestore_client.py    # Inicializa el cliente de Firestore usando las credenciales (comentado)
│
├── model/                     # Schemas Pydantic para request/response
│   ├── EmpleadoSchema.py      # Modelos para crear/editar empleados
│   ├── ConversacionSchema.py  # Modelos para crear/consultar conversaciones
│   ├── QuejaSchema.py         # Modelos para enviar una queja desde el agent
│   └── RelationshipSchema.py  # Modelo para registrar una relación
│
├── api/                       # Routers y endpoints organizados por entidad
│   ├── employees.py           # Endpoints /employees/
│   ├── conversations.py       # Endpoints /conversations/
│   ├── complaints.py          # Endpoints /complaints/
│   └── relationships.py       # Endpoints /relationships/
│
└── utils/                     # (Opcional) Funciones auxiliares, middleware, logging
    └── auth.py                # Lógica de autenticación JWT (planificada)
````

---

### 2. Crear Entorno Virtual

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
```

### 3. Instalar Dependencias

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Configurar Variables de Entorno

Crea un archivo llamado `.env` en la carpeta `backend/` (o copia y renombra `.env.example` si existe). Completa con:

```dotenv
FIRESTORE_PROJECT_ID=tu_id_de_proyecto_firestore
FIRESTORE_CREDENTIALS=/ruta/absoluta/a/serviceAccountKey.json
SECRET_KEY=clave_supersecreta_para_JWT
```

* `FIRESTORE_PROJECT_ID`: El ID de tu proyecto de Google Cloud.
* `FIRESTORE_CREDENTIALS`: Ruta al JSON de credenciales de tu cuenta de servicio con permisos de Firestore.
* `SECRET_KEY`: Cadena aleatoria que se usará para firmar tokens JWT (planificado).

> **Importante**: Nunca subas tu archivo `.env` con credenciales a repositorios públicos.

### 5. Ejecutar el Servidor FastAPI

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

* **`--reload`**: Permite recarga automática al cambiar código en desarrollo.
* El endpoint raíz estará disponible en:

  * Documentación interactiva Swagger UI: `http://localhost:8000/docs`
  * Redoc: `http://localhost:8000/redoc`

---

## 🗂️ Descripción de Endpoints

A continuación se muestran los principales endpoints disponibles, organizados por funcionalidad.

### Empleados

* **GET /employees/**

  * **Descripción**: Obtener lista de todos los empleados.
  * **Response**:

    ```json
    [
      {
        "id": "empleado_123",
        "nombre": "Juan Pérez",
        "correo": "juan@empresa.com",
        "cargo": "Analista",
        "equipo": "Equipo A"
      },
      { … }
    ]
    ```
* **GET /employees/{id}**

  * **Descripción**: Obtener datos de un empleado por su `id`.
  * **Response**:

    ```json
    {
      "id": "empleado_123",
      "nombre": "Juan Pérez",
      "correo": "juan@empresa.com",
      "cargo": "Analista",
      "equipo": "Equipo A"
    }
    ```
* **POST /employees/**

  * **Descripción**: Crear un nuevo empleado.
  * **Request Body (JSON)**:

    ```json
    {
      "nombre": "María López",
      "correo": "maria@empresa.com",
      "cargo": "Desarrolladora",
      "equipo": "Equipo B"
    }
    ```
  * **Response** (HTTP 201 Created):

    ```json
    {
      "id": "empleado_456",
      "nombre": "María López",
      "correo": "maria@empresa.com",
      "cargo": "Desarrolladora",
      "equipo": "Equipo B"
    }
    ```
* **PUT /employees/{id}**

  * **Descripción**: Actualizar información de un empleado existente.
  * **Request Body (JSON)**: Campos opcionales (al menos uno):

    ```json
    {
      "cargo": "Senior Developer",
      "equipo": "Equipo C"
    }
    ```
  * **Response** (HTTP 200 OK): Objeto completo actualizado.
* **DELETE /employees/{id}**

  * **Descripción**: Eliminar un empleado.
  * **Response** (HTTP 204 No Content).

---

### Conversaciones

* **GET /conversations/**

  * **Descripción**: Listar todas las conversaciones (puede filtrar por `user_id` con query param).
  * **Query Params**: `user_id` (opcional)
  * **Response**:

    ```json
    [
      {
        "id": "conv_001",
        "user_id": "empleado_123",
        "fecha_creacion": "2025-05-25T10:00:00Z",
        "mensajes": [ /* array de mensajes */ ]
      },
      { … }
    ]
    ```
* **GET /conversations/{id}**

  * **Descripción**: Obtener los detalles de una conversación específica, incluyendo todos los mensajes.
  * **Response**:

    ```json
    {
      "id": "conv_001",
      "user_id": "empleado_123",
      "fecha_creacion": "2025-05-25T10:00:00Z",
      "mensajes": [
        {
          "sender": "user_123",
          "texto": "Mensaje del usuario",
          "timestamp": "2025-05-25T10:01:00Z"
        },
        {
          "sender": "agent",
          "texto": "Respuesta del agente",
          "timestamp": "2025-05-25T10:01:05Z"
        }
      ]
    }
    ```
* **POST /conversations/**

  * **Descripción**: Crear una nueva conversación inicial.
  * **Request Body (JSON)**:

    ```json
    {
      "user_id": "empleado_123",
      "primer_mensaje": "Hola, agente"
    }
    ```
  * **Response** (HTTP 201 Created): Objeto de conversación recién creado.
* **PUT /conversations/{id}**

  * **Descripción**: Agregar un mensaje (usuario o agente) a una conversación existente.
  * **Request Body (JSON)**:

    ```json
    {
      "sender": "user_123",       // o "agent"
      "texto": "Texto del mensaje"
    }
    ```
  * **Response** (HTTP 200 OK): Objeto de conversación con el nuevo mensaje añadido.

---

### Quejas

* **GET /complaints/**

  * **Descripción**: Listar todas las quejas registradas (se puede filtrar por `remitente`, `destinatario` o `tipo`).
  * **Query Params**:

    * `remitente` (opcional)
    * `destinatario` (opcional)
    * `tipo` (opcional)
  * **Response**:

    ```json
    [
      {
        "id": "queja_001",
        "remitente": "empleado_123",
        "destinatario": "empleado_456",
        "texto": "Sobrecarga de tareas",
        "tipo": "Sobrecarga de tareas",
        "emociones": ["estrés", "agotamiento"],
        "nombres_mencionados": ["Empleado B"],
        "conflictos": ["plazos imposibles"],
        "timestamp": "2025-05-25T10:02:00Z"
      },
      { … }
    ]
    ```
* **POST /complaints/**

  * **Descripción**: Insertar o actualizar una queja proveniente del agente.
  * **Request Body (JSON)**:

    ```json
    {
      "remitente": "empleado_123",
      "destinatario": "empleado_456",
      "texto": "Sobrecarga de tareas con plazos imposibles",
      "tipo": "Sobrecarga de tareas",
      "emociones": ["estrés", "agotamiento"],
      "nombres_mencionados": ["Empleado B"],
      "conflictos": ["plazos imposibles"]
    }
    ```
  * **Response** (HTTP 201 Created o 200 OK): Objeto de queja almacenado o actualizado.
* **DELETE /complaints/{id}**

  * **Descripción**: Eliminar una queja específica.
  * **Response** (HTTP 204 No Content).

---

### Relaciones

* **GET /relationships/**

  * **Descripción**: Listar todas las relaciones “remitente → destinatario”.
  * **Query Params**:

    * `remitente` (opcional)
    * `destinatario` (opcional)
  * **Response**:

    ```json
    [
      {
        "id": "rel_001",
        "remitente": "empleado_123",
        "destinatario": "empleado_456",
        "tipo_conflicto": "Sobrecarga de tareas",
        "timestamp": "2025-05-25T10:02:30Z"
      },
      { … }
    ]
    ```
* **POST /relationships/**

  * **Descripción**: Crear un nuevo vínculo de conflicto entre dos empleados a partir de una queja.
  * **Request Body (JSON)**:

    ```json
    {
      "remitente": "empleado_123",
      "destinatario": "empleado_456",
      "tipo_conflicto": "Sobrecarga de tareas"
    }
    ```
  * **Response** (HTTP 201 Created): Objeto de relación almacenado.

---
