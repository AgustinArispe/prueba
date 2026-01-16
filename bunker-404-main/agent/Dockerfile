FROM python:3.10-slim

WORKDIR /app/agent

# Instalar sistema y dependencias
RUN apt-get update && apt-get install -y build-essential && rm -rf /var/lib/apt/lists/*

# Copiar solo la carpeta del agente
COPY agent/ ./

# Instalar requerimientos
RUN pip install --upgrade pip && pip install -r requirements.txt

EXPOSE 8001

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]