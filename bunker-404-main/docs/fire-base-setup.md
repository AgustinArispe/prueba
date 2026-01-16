# Configuración del entorno con Firebase

Este proyecto utiliza Firebase como base de datos. A continuación, se detallan los pasos necesarios para configurar el entorno local y poder probar la API.

## 1. Archivo de credenciales

Pedir el archivo `firebase-credentials-bunker404-dev.json` al Scrum Master (o al rol responsable).

Colocar el archivo dentro del siguiente directorio del proyecto:

`backend/config/`

⚠️ Este archivo **no debe subirse al repositorio**. Está incluido en `.gitignore`.

## 2. Instalación de dependencias

Asegurate de tener `pip` y un entorno virtual activo. Luego, ejecutá:

```bash
pip install -r requirements.txt
```

## 3. Ejecutar el servidor

Desde la raíz del backend corre el servidor de FastAPI:

```bash
uvicorn main:app --reload
```

## 4. Probá la API

Abre tu navegador y accede a la documentación de la API en:

`http://127.0.0.1:8000/docs`
