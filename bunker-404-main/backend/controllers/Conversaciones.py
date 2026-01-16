from fastapi import APIRouter, HTTPException, Path, Body, status
from typing import List
from model.Conversacion import (
    Conversation,
    ChatMessage,
    ConversationDetail,
    CreateConversationRequest,
    CreateMessageRequest
)
from model.temaConversacion import TemaInteraccion
from services.ConversacionesFS import (
    get_all_conversations,
    get_conversation_by_id,
    create_conversation,
    add_message_to_conversation,
    delete_conversation as delete_conversationfn,
    get_conversaciones_de_usuario,
    get_conversaciones_between_empleados,
    add_tema_y_emociones as add_tema_y_emociones_fn
)
from google.cloud import firestore

router = APIRouter(
    prefix="/conversations",
    tags=["conversations"],
    responses={404: {"description": "Not found"}},
)


# feature 28/5
@router.delete("/{conversation_id}", status_code=204)
async def delete_conversation(conversation_id: str = Path(..., title="ID de la conversación a eliminar")):
    """
    Elimina una conversacion pasando su id
    """
    deleted = delete_conversationfn(conversation_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Conversación no encontrada")


@router.get("/", response_model=List[Conversation])
async def read_conversations(
        user: str = Body(default=None)
):
    """
    Obtiene todas las conversaciones del usuario actual.
    Cada conversación incluye solo el último mensaje.
    """
    conversations = get_all_conversations(user)
    return conversations


@router.get("/{conversation_id}", response_model=ConversationDetail)
async def read_conversation(
        conversation_id: str = Path(..., title="ID de la conversación a obtener")
):
    """
    Obtiene los mensajes de una conversación específica.
    Usa el DTO ConversationDetail que incluye todos los mensajes.
    """
    conversation = get_conversation_by_id(conversation_id)

    if conversation is None:
        raise HTTPException(status_code=404, detail="Conversación no encontrada")

    return conversation


# Fase 2
@router.post("/", response_model=Conversation, status_code=201)
async def create_new_conversation(
        conversation_request: CreateConversationRequest = Body(...)
):
    """
    Crea una nueva conversación vacía.
    """
    conversation = create_conversation(conversation_request)
    return conversation


@router.post("/{conversation_id}/messages", response_model=ChatMessage, status_code=201)
async def add_message(
        conversation_id: str = Path(..., title="ID de la conversación"),
        message_request: CreateMessageRequest = Body(...)
):
    """
    Añade un nuevo mensaje a una conversación existente.
    """
    message = add_message_to_conversation(conversation_id, message_request)

    if message is None:
        raise HTTPException(status_code=404, detail="Conversación no encontrada")

    return message


@router.get("/usuario/{user_id}", response_model=List[Conversation])
async def get_conversations_for_user(user_id: str = Path(..., title="ID del usuario")):
    conversaciones = get_conversaciones_de_usuario(user_id)
    return conversaciones


@router.get("/usuario/{id_1}/{id_2}", response_model=List[Conversation])
async def get_conversations_between_employees(
        id_1: str = Path(..., title="ID empleado 1"),
        id_2: str = Path(..., title="ID empleado 2")):
    conversaciones = get_conversaciones_between_empleados(id_1, id_2)
    return conversaciones


@router.patch("/{id_conversation}/add_tema_y_emociones", response_model=Conversation)
async def add_tema_y_emociones(
        id_conversation: str = Path(..., title="ID de la conversación"),
        tema: TemaInteraccion = Body(..., title="Tema de la conversación"),
):
    conversacion = add_tema_y_emociones_fn(id_conversation, tema)
    if conversacion is None:
        raise HTTPException(status_code=404, detail="Conversación no encontrada")
    return conversacion
