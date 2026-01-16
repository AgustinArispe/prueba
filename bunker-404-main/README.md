# 🤖 Agente Conversacional de Recursos Humanos

![Proyecto Agente RH](https://img.shields.io/badge/Proyecto-Agente%20RH-blue)  
![Estado](https://img.shields.io/badge/Estado-En%20Desarrollo-yellow)  
![Lenguajes](https://img.shields.io/badge/Lenguajes-Python%20|%20TypeScript-blue)

> **Un asistente virtual especializado en captar quejas de empleados, almacenar conversaciones en Firestore y detectar relaciones laborales entre usuarios.**  
> El proyecto está dividido en tres partes principales:
> 1. **agent** (lógica del agente conversacional)
> 2. **backend** (API REST con FastAPI)
> 3. **frontend** (Next.js + React Native)

---

## 📋 Tabla de Contenidos

1. [Descripción General](#-descripción-general)  
2. [Stack Tecnológico](#-stack-tecnológico)  
3. [Estructura del Proyecto](#-estructura-del-proyecto)  
4. [Instalación y Configuración](#-instalación-y-configuración)  
   - [1. Agent (Python)](#1-agent-python)  
   - [2. Backend (FastAPI)](#2-backend-fastapi)  
   - [3. Frontend (Next.js / React Native)](#3-frontend-nextjs--react-native)  
5. [Cómo Funciona Cada Componente](#-cómo-funciona-cada-componente)  
   - [Agent](#agent)  
   - [Backend](#backend)  
   - [Frontend](#frontend)  
6. [Características Principales](#-características-principales)  
7. [Ejemplos de Uso](#-ejemplos-de-uso)  

---

## 🔎 Descripción General

Este repositorio alberga un **Agente Conversacional de Recursos Humanos** cuyo objetivo principal es:

- **Detectar y registrar quejas laborales** de empleados.
- **Mantener un historial de conversación** por cada usuario.
- **Extraer información estructurada** de las quejas (tipo, emociones, destinatarios, conflictos, nombres involucrados).
- **Detectar relaciones** e interacciones entre dos empleados (por ejemplo, “usuario A se queja de usuario B”).
- **Persistir todos los datos en Firestore** (Google Cloud Firestore) para posibles análisis y reportes.
- Exponer una **API REST** (FastAPI) para que el frontend (Next.js / React Native) y el agente Python se comuniquen de forma unificada.

El proyecto se organiza en **tres carpetas/proyectos independientes**:

1. **/agent**:  
   - Contiene la lógica del asistente virtual (Python 3.10+).  
   - Se apoya en Google Gemini 2.0 (vía `google.generativeai`) y en LangChain.  
   - Cuenta con su propio `ReadMe.md` (muy completo) donde se detalla la arquitectura interna del agente (“prompt”, módulos de quejas, validaciones, etc.).  

2. **/backend**:  
   - Un servicio RESTful construido con FastAPI.  
   - Expone endpoints para:  
     - Gestionar usuarios y relaciones entre empleados.  
     - Crear, actualizar y consultar conversaciones.  
     - Almacenar quejas extraídas, junto con metadatos (emociones, tipo, etc.).  
   - Opera con Firestore como base de datos central.  

3. **/frontend**:  
   - Interfaz de usuario desarrollada con **Next.js** (versión Web).  
   - Elementos móviles (React Native) en una carpeta interna del frontend (si se despliega en dispositivos).  
   - Consume la API del backend para:  
     - Iniciar sesión / registrarse (autenticación básica).  
     - Enviar mensajes al agente.  
     - Visualizar histórico de conversaciones y quejas.  
     - Mostrar relaciones entre empleados y reportes de quejas.  

---

## 🛠️ Stack Tecnológico

| Componente  | Lenguaje / Framework            | Librerías / Servicios                                         |
|-------------|---------------------------------|----------------------------------------------------------------|
| **Agent**   | Python 3.10+                    | FastAPI, `google.generativeai` (Gemini 2.0), LangChain, Pydantic, Firestore (Python SDK) |
| **Backend** | Python 3.10+ (FastAPI)          | FastAPI, Pydantic, Uvicorn, Google Cloud Firestore (Python SDK), Python-dotenv |
| **Frontend**| TypeScript / Next.js (React)    | Next.js, React, React Native (para versión móvil), Axios (o Fetch API), Tailwind CSS (opcional) |
| **Base de datos** | Google Cloud Firestore    | Cloud Firestore (NoSQL)                                        |
| **Autenticación** | Cookies / JWT (FastAPI)    | `python-jose`, `passlib`, `python-dotenv`, NextAuth.js (opcional) |

---

## 📁 Estructura del Proyecto

```bash
├── agent/  
│   ├── main.py  
│   ├── requirements.txt  
│   ├── ReadMe.md                # Documentación interna completa del agente  
│   ├── resources/  
│   │   ├── chat_logic.py  
│   │   ├── config.py  
│   │   ├── schemas.py  
│   │   └── modules/  
│   │       └── Complaint.py  
│   └── ...otros módulos del agente  
│  
├── backend/  
│   ├── .env                      # Variables de entorno: credenciales de Firestore, claves secretas, etc.  
│   ├── main.py                   # Punto de entrada de FastAPI  
│   ├── requirements.txt          # Dependencias del backend  
│   ├── crud/                     # CRUDs para Empleado, Equipo, Conversaciones, Quejas  
│   │   ├── Empleado.py  
│   │   ├── Equipo.py  
│   │   ├── Conversaciones.py  
│   │   └── Queja.py  
│   ├── db/                       # Configuración e inicialización de Firestore  
│   ├── model/                    # Modelos Pydantic / Schemas para la API  
│   ├── api/                      # Router y endpoints de FastAPI  
│   │   ├── employees.py  
│   │   ├── conversations.py  
│   │   └── complaints.py  
│   └── ...  
│  
└── frontend/  
    ├── .gitignore  
    ├── package.json  
    ├── pnpm-lock.yaml  
    ├── next.config.ts  
    ├── public/                   # Recursos estáticos (imágenes, íconos, fonts)  
    ├── src/                      # Código fuente del Frontend Web y Móvil  
    │   ├── pages/                # Rutas de Next.js (index.tsx, login.tsx, etc.)  
    │   ├── components/           # Componentes React reutilizables (ChatBox, HistoriaQuejas, Reportes)  
    │   ├── services/             # Lógica de llamadas a la API (Axios / fetch wrappers)  
    │   ├── styles/               # Archivos CSS / Tailwind  
    │   └── mobile/               # Código React Native (si aplica)  
    └── README.md                 # Documentación y guía de usuario del frontend  
````

> **Nota:** Dentro de `agent/` y `frontend/` encontrarás un README separado para profundizar en la configuración y uso de cada uno de esos módulos. El presente `README.md` hace foco en la visión global y pasos iniciales para desplegar todo el sistema.

---

## ⚙️ Instalación y Configuración

> **Prerequisitos generales (a nivel de máquina local / servidor):**
>
> * Tener instalado Python 3.10+ y Node.js ≥ 16 / npm (o pnpm).
> * Tener una cuenta de Google Cloud con un proyecto configurado para Firestore.
> * Disponer de credenciales (JSON) para acceder a Firestore o usar Application Default Credentials (ADC).

### 1. Agent (Python)

1. **Clonar el repositorio**

   ```bash
   git clone <URL_REPO>  
   cd <REPO_ROOT>/agent
   ```
2. **Crear y activar entorno virtual**

   ```bash
   python -m venv venv  
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. **Instalar dependencias**

   ```bash
   pip install -r requirements.txt
   ```
4. **Configurar credenciales de Google Gemini & Firestore**

   * Editar `resources/config.py`:

     ```python
     genai.configure(api_key="TU_GOOGLE_API_KEY")
     ```
   * Guardar el `serviceAccountKey.json` de Firestore o configurar ADC.
   * Exportar variable de entorno (ejemplo Linux/macOS):

     ```bash
     export GOOGLE_APPLICATION_CREDENTIALS="/ruta/al/serviceAccountKey.json"
     ```
5. **Ejecutar el agente (API interna)**

   ```bash
   uvicorn main:app --reload --port 8001
   ```

   > El agente quedará expuesto en `http://localhost:8001/chat` como endpoint POST.
   > Consulta `agent/ReadMe.md` para más detalles de arquitectura interna, prompts y ejemplos.

---

### 2. Backend (FastAPI)

1. **Desde la raíz del repositorio**

   ```bash
   cd <REPO_ROOT>/backend
   ```
2. **Crear y activar entorno virtual**

   ```bash
   python -m venv venv  
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. **Instalar dependencias**

   ```bash
   pip install -r requirements.txt
   ```
4. **Configurar variables de entorno**

   * Copiar el archivo de ejemplo `.env.example` a `.env` y completar:

     ```
     FIRESTORE_PROJECT_ID=tu_proyecto_firestore
     FIRESTORE_CREDENTIALS=/ruta/al/serviceAccountKey.json
     SECRET_KEY=una_clave_secreta_para_JWT
     ```
5. **Ejecutar el servidor**

   ```bash
   uvicorn main:app --reload --port 8000
   ```

   > La API REST quedará disponible en `http://localhost:8000`.
   >
   > Consulta el código dentro de `backend/api/` para detalles de rutas y data models.

---

### 3. Frontend (Next.js / React Native)

1. **Desde la raíz del repositorio**

   ```bash
   cd <REPO_ROOT>/frontend
   ```
2. **Instalar dependencias**

   ```bash
   npm install  
   # ó  
   pnpm install
   ```
3. **Configurar variables de entorno**

   * Crear un archivo `.env.local` con las siguientes variables:

     ```
     NEXT_PUBLIC_API_BASE_URL=http://localhost:8000  
     # Si el agente corre en otro puerto / host:
     NEXT_PUBLIC_AGENT_URL=http://localhost:8001  
     ```
4. **Ejecutar el servidor de desarrollo (Web)**

   ```bash
   npm run dev  
   # ó  
   pnpm run dev
   ```

   > El frontend web se levantará en `http://localhost:3000`.
   > Para la versión móvil (React Native), navegar a la carpeta `src/mobile/` y seguir las instrucciones internas (Expo o React Native CLI).

---

## 🔄 ¿Cómo Funciona Cada Componente?

### Agent

* **Propósito**:
  Desplegar un endpoint (FastAPI) que reciba mensajes de empleados, genere respuestas empáticas utilizando Google Gemini 2.0 y LangChain, y extraiga quejas laborales en JSON.
* **Flujo interno**:

  1. El usuario envía un JSON con `{ user_id, message }` al endpoint `/chat`.
  2. Se valida el mensaje (saludos, despedidas, temas prohibidos).
  3. Si aplica, se construye un prompt dinámico con historial y reglas (empleado → HR).
  4. **Gemini 2.0** responde con texto empático.
  5. El módulo `Complaint.py` detecta si es queja y extrae campos (remitente, destinatario, tipo, emociones, conflictos, nombres).
  6. Se retorna un JSON con `{ reply, complaint (opcional) }` para que el backend lo almacene.

### Backend

* **Propósito**:
  Centralizar toda la lógica REST, exponer rutas seguras para gestionar empleados, conversaciones, quejas y relaciones.
* **Módulos principales**:

  * **`crud/Empleado.py`**: operaciones CRUD sobre colección `employees` en Firestore.
  * **`crud/Conversaciones.py`**: guarda cada mensaje enviado/recibido (with timestamp, user\_id, agente\_id, etc.).
  * **`crud/Queja.py`**: inserta o actualiza documentos de quejas con el JSON extraído por el agent.
  * **`crud/Equipo.py`** y **`crud/Relationships.py`**: lógica para detectar relaciones entre empleados (p. ej. “A se queja de B”).
* **Endpoints destacados**:

  * **POST /conversations/**: Crea una nueva conversación en Firestore (documento con array de mensajes inicial).
  * **PUT /conversations/{id}**: Agrega un nuevo mensaje (cliente o agente) al array de la conversación.
  * **GET /conversations/{id}**: Devuelve detalles de la conversación, incluyendo historial.
  * **POST /complaints/**: Recibe un JSON de queja (desde el agente) y lo inserta/actualiza en Firestore.
  * **POST /relationships/**: Dado un `complaint` con remitente y destinatario, registra una relación en la colección `relationships`.

### Frontend

* **Propósito**:
  Ofrecer una interfaz web (Next.js) donde los empleados comienzan sesión, charlan con el agente y visualizan el estado de sus quejas. También contar con una versión móvil (React Native).
* **Flujo de trabajo**:

  1. El usuario hace login/register (puede ser básico con JWT o sesión en cookies).
  2. Redirige al chat, donde se visualiza un componente **ChatBox**.
  3. Cada mensaje enviado:

     * Llama a **`backend/api/conversations/`** para registrar el mensaje del usuario.
     * Luego envía el texto al **`agent`** (`http://localhost:8001/chat`).
     * Recibe la respuesta del agente (texto + posible objeto de queja).
     * Si hay objeto de queja, hace POST a **`backend/api/complaints/`** para guardar/actualizar.
     * Si la queja referencia otro empleado (destinatario), hace POST a **`backend/api/relationships/`**.
     * Muestra la respuesta proveniente del agente en pantalla.
  4. El usuario puede navegar a una pestaña **“Historial de Quejas”** para ver un listado de sus quejas activas (lista extraída de Firestore).
  5. En **“Reportes”**, visualizar gráficas sencillas (número de quejas por tipo, emociones más frecuentes, redes de relaciones conflictivas, etc.).

---

1. **Frontend**: Envía el mensaje del usuario al **Backend**.
2. **Backend** guarda el mensaje en Firestore (colección `conversations`).
3. **Backend** reenvía (POST) el mensaje al **Agent** (`/chat`).
4. **Agent** utiliza LangChain + Gemini 2.0 para generar respuesta empática y ejecuta los prompts de **Complaint** para extraer JSON de la queja (si existe).
5. **Agent** devuelve un JSON a **Backend** con dos campos:

   ```json
   {
     "reply": "<texto de respuesta empática>",
     "complaint": { /* objeto JSON de queja o null */ }
   }
   ```
6. **Backend**:

   * Almacena la respuesta del agente en la colección `conversations`.
   * Si `complaint != null`, lo guarda/actualiza en la colección `complaints`.
   * Si la queja tiene `destinatario`, inserta registro en `relationships`.
7. **Backend** devuelve al **Frontend** el texto de respuesta (`reply`) y confirma el guardado de la queja. El **Frontend** muestra el texto en pantalla y actualiza vistas de historial/reportes.

---

## ⭐ Características Principales

* 🤗 **Respuestas empáticas y profesionales**: El agente está entrenado para hablar con un tono cálido, cercano y libre de juicios.
* 🛡️ **Filtros de contenido**: Si el usuario menciona política, religión, ideologías o temas prohibidos, el agente responde con un mensaje genérico de rechazo (p.ej. “Lo siento, pero no puedo hablar de política…”).
* 📑 **Historial de conversaciones**: Cada mensaje (cliente y agente) se guarda cronológicamente en Firestore para mantener contexto y trazabilidad.
* 🗃️ **Extracción de quejas**: A partir de lenguaje natural, el agente extrae un objeto JSON con campos como:

  * `remitente` (empleado que se queja)
  * `destinatario` (persona señalada en la queja)
  * `texto` (resumen de la queja)
  * `tipo` (Sobrecarga de tareas, Conflicto social, Problema con liderazgo, Falta de recursos, Otro)
  * `emociones` (lista de emociones detectadas)
  * `nombres_mencionados` (lista de nombres propios)
  * `conflictos` (lista de conflictos identificados)
* 🔗 **Detección de relaciones laborales**: Si en la queja aparece un destinatario/“jefe”, se crea un vínculo en la base de datos para futuras métricas de clima organizacional.
* 📊 **Reportes básicos**: El frontend permite ver estadísticas sencillas:

  * Número de quejas por tipo.
  * Emociones más frecuentes.
  * Red de relaciones “empleado → destinatario” con posibles conflictos.
* 🔐 **Autenticación y Roles**: Planificado para permitir login con JWT (empleado vs. administrador de RRHH) y proteger rutas sensibles (p.ej. endpoints de reportes).

---

## 📖 Ejemplos de Uso

### 1. Conversación de muestra

```bash
# 1. El usuario envía mensaje al frontend:
Usuario:  
> “Estoy súper estresado, mi jefe me asigna tareas imposibles en plazos cortos.”

# 2. Frontend hace POST a Backend:
/conversations  
Payload:
{
  "user_id": "user_1234",
  "message": "Estoy súper estresado, mi jefe me asigna tareas imposibles en plazos cortos."
}

# 3. Backend guarda mensaje en Firestore y reenvía a Agent:
Agent recibe:
{
  "user_id": "user_1234",
  "message": "Estoy súper estresado, mi jefe me asigna tareas imposibles en plazos cortos."
}

# 4. Agent genera respuesta:
{
  "reply": "Entiendo que te sientas abrumado. ¿Podrías contarme desde cuándo ocurre esta situación y si hay ejemplos concretos de tareas imposibles?",
  "complaint": {
    "remitente": "user_1234",
    "destinatario": "jefe",
    "texto": "Sobrecarga de tareas con plazos cortos",
    "tipo": "Sobrecarga de tareas",
    "emociones": ["estrés", "agotamiento"],
    "nombres_mencionados": ["jefe"],
    "conflictos": ["tareas imposibles", "plazos cortos"]
  }
}

# 5. Backend recibe la respuesta, guarda en Firestore:
- Inserta mensaje del agente en `conversations/{conv_id}`.  
- Inserta/actualiza `complaints/{complaint_id}`.  
- Si `destinatario == "jefe"`, crea registro en `relationships/{rel_id}`.

# 6. Frontend muestra al usuario:
“Entiendo que te sientas abrumado. ¿Podrías contarme desde cuándo ocurre esta situación y si hay ejemplos concretos de tareas imposibles?”
```

---
