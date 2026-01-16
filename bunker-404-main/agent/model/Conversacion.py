from pydantic import BaseModel
from typing import List, Literal, Optional
from model.temaConversacion import TemaInteraccion


class ChatMessage(BaseModel):
    message: str
    timestamp: str  # formato ISO 8601
    sender: Literal["user", "bot"]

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

# DTO para conversaciones completas (cuando se solicita una conversación específica)
class ConversationDetail(BaseModel):
    id_conversation: str
    sender_uid: str
    reciever_uid: str
    reciever_name: str
    messages: List[ChatMessage] = []
    tema_iteracciones: List[TemaInteraccion] = []
    class Config:
        arbitrary_types_allowed = True


# Fase 2
class CreateConversationRequest(BaseModel):
    sender_uid: str
    reciever_uid: str
    reciever_name: str
    
    class Config:
        arbitrary_types_allowed = True

class CreateMessageRequest(BaseModel):
    message: str
    sender: Literal["user", "bot"]
    
    class Config:
        arbitrary_types_allowed = True