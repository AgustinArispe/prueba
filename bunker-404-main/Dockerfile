FROM python:3.10-slim

WORKDIR /app/backend

# Instalar dependencias del sistema
RUN apt-get update && apt-get install -y build-essential && rm -rf /var/lib/apt/lists/*

# Copiar solo el backend
COPY backend/ ./

# Instalar dependencias Python
RUN pip install --upgrade pip && pip install -r requirements.txt

# Exponer puerto de FastAPI
EXPOSE 8000

# Arrancar la aplicación
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
