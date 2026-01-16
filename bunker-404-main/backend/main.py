# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers.EmpleadoController import router as routerEmpleado
from controllers.EquipoController import router as routerEquipo
from controllers.Conversaciones import router as routerConversaciones
from controllers.Queja import router as routerQueja
from fastapi.responses import JSONResponse 

"""
from api.Proyecto import router as routerProyecto
from api.Tarea import router as routerTarea
"""
app = FastAPI(title="Bunker 404 - Backend")

@app.get("/")
async def root():
    return JSONResponse(content={
        "message": "El backend del Bunker-404 funciona correctamente. Para más información sobre los endpoints, visitá /docs"
    })

# CORS para permitir comunicación con frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routerEmpleado)
app.include_router(routerEquipo)
app.include_router(routerConversaciones)
app.include_router(routerQueja)

"""

app.include_router(routerProyecto)
app.include_router(routerTarea)
"""