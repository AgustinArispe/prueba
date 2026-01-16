from pydantic import BaseModel
from typing import List, Literal, Optional
from datetime import date

class ChatRequest(BaseModel):
    user_id: str
    conv_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str

class ChatMessage(BaseModel):
    message: str
    timestamp: str  # formato ISO 8601
    sender: Literal["user", "bot"]

    class Config:
        arbitrary_types_allowed = True

class EmocionDetectada(BaseModel):
    id_involucrado: str
    emocion: str
    intensidad: int
    importancia: int

    class Config:
        arbitrary_types_allowed = True

class TemaInteraccion(BaseModel):
    fecha: date
    emociones_detectadas: List[EmocionDetectada]
    resumen_causa: str
    id_inicio_mensaje: str
    id_fin_mensaje: str

    class Config:
        arbitrary_types_allowed = True

class Conversation(BaseModel):
    id_conversation: Optional[str] = None
    sender_uid: str
    reciever_uid: str
    reciever_name: str
    last_message: Optional[ChatMessage] = None
    participants: List[str] = []  
    tema_iteracciones: List[TemaInteraccion] = []
    class Config:
        arbitrary_types_allowed = True