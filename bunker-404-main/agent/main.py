from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model.schemas import ChatRequest, ChatResponse
#from resources.chat_logic import obtener_respuesta
from fastapi.responses import JSONResponse
from bunker404_agente import BunkerAgentWrapper


app = FastAPI(title="Agente Recursos Humanos Bunker-404")

@app.get("/")
async def root():
    return JSONResponse(content={
        "message": "El agente de Recursos Humanos Bunker-404 está funcionando correctamente. Para más información sobre los endpoints, visitá /docs"
    })


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # O ["*"] para permitir todos los orígenes (¡cuidado en producción!)
    allow_credentials=True,
    allow_methods=["*"],  # Métodos permitidos: GET, POST, etc.
    allow_headers=["*"],  # Cabeceras permitidas
)

agent_orchestrators: dict[str, BunkerAgentWrapper] = {} 

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    user_id = request.user_id
    mensaje = request.message.strip().lower()
    conv_id = request.conv_id

    if user_id not in agent_orchestrators:
        try:
            agent_orchestrators[user_id,conv_id] = BunkerAgentWrapper(user_id=user_id, conv_id=conv_id)
        except ValueError as e:
            return ChatResponse(reply=f"Lo siento, no pude iniciar la conversación. Error de configuración: {e}")
    
    current_orchestrator = agent_orchestrators[user_id,conv_id]

    respuesta_bot = await current_orchestrator.ask_agent(mensaje)
    return ChatResponse(reply=respuesta_bot)



