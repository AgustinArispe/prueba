from google.cloud.firestore_v1 import DocumentSnapshot
from google.cloud.firestore_v1.query_results import QueryResultsList

from config.firebase_config import get_db
from model.Conversacion import Conversation, ChatMessage, ConversationDetail, CreateConversationRequest, \
    CreateMessageRequest
from typing import List, Optional
from datetime import datetime, date
from google.cloud import firestore  # Añadida esta importación
from model.temaConversacion import TemaInteraccion

collection_name = "conversations"
db = get_db()


# feature 28/5
def delete_conversation(conversation_id: str) -> bool:
    print(conversation_id)
    doc_ref = db.collection(collection_name).document(conversation_id)
    if not doc_ref.get().exists:
        return False
    doc_ref.delete()
    return True


def get_all_conversations(user_id: str) -> List[Conversation]:
    """
    Obtiene todas las conversaciones donde el usuario es participante,
    usando una sola consulta optimizada
    """
    # Usar participants para obtener conversaciones en una sola consulta
    docs = None
    if user_id is None:
        docs = db.collection(collection_name).get()
    else:
        docs = db.collection(collection_name).where("participants", "array_contains", user_id).get()
        if not docs:
            docs = db.collection(collection_name).where("sender_uid", "==", user_id).get()

    conversations = []

    for doc in docs:
        data = doc.to_dict()

        # Extraer solo el ltimo mensaje si existe
        last_message = None
        if "messages" in data and data["messages"]:
            last_message = data["messages"][-1]

        conversation = Conversation(
            id_conversation=doc.id,
            sender_uid=data.get("sender_uid", ""),
            reciever_uid=data.get("reciever_uid", ""),
            reciever_name=data.get("reciever_name", ""),
            last_message=last_message,
            participants=data.get("participants", []),
            tema_iteracciones=data.get("tema_iteracciones", []),
        )
        conversations.append(conversation)

    return conversations


def get_conversation_by_id(conversation_id: str) -> Optional[ConversationDetail]:
    """
    Obtiene una conversación específica con todos sus mensajes.
    Usa el DTO ConversationDetail que incluye todos los mensajes.
    """
    doc = db.collection(collection_name).document(conversation_id).get()

    if doc.exists:
        data = doc.to_dict()

        # Asegurarnos de que tenemos al menos la lista vacía de mensajes
        if "messages" not in data:
            data["messages"] = []
        if "tema_iteraccion" not in data:
            data["tema_iteraccion"] = []

        return ConversationDetail(
            id_conversation=doc.id,
            sender_uid=data.get("sender_uid", ""),
            reciever_uid=data.get("reciever_uid", ""),
            reciever_name=data.get("reciever_name", ""),
            messages=data.get("messages", []),
            tema_iteracciones=data.get("tema_iteracciones", [])
        )

    return None


# Fase 2
def create_conversation(conversation_request: CreateConversationRequest) -> Conversation:
    """
    Crea una nueva conversación vacía
    """
    # Preparar datos de la conversación
    conversation_data = conversation_request.dict()

    # Añadir lista de participantes para optimizar consultas
    conversation_data["participants"] = [
        conversation_request.sender_uid,
        conversation_request.reciever_uid
    ]

    # Inicializar mensajes como lista vacía
    conversation_data["messages"] = []
    conversation_data["tema_iteracciones"] = []
    # Crear documento en Firestore
    doc_ref = db.collection(collection_name).document()
    doc_ref.set(conversation_data)

    # Devolver objeto Conversation con ID generado
    return Conversation(
        id_conversation=doc_ref.id,
        **conversation_data
    )


def add_message_to_conversation(
        conversation_id: str,
        message_request: CreateMessageRequest
) -> Optional[ChatMessage]:
    """
    Añade un mensaje a una conversación existente
    """
    # Obtener referencia al documento
    doc_ref = db.collection(collection_name).document(conversation_id)
    doc = doc_ref.get()

    if not doc.exists:
        return None

    # Crear objeto ChatMessage
    timestamp = datetime.utcnow().isoformat() + "Z"  # Formato ISO 8601 con Z para UTC
    new_message = ChatMessage(
        message=message_request.message,
        timestamp=timestamp,
        sender=message_request.sender
    )

    # Convertir a diccionario para Firestore
    message_dict = new_message.dict()

    # Actualizar documento con el nuevo mensaje en la matriz
    doc_ref.update({
        "messages": firestore.ArrayUnion([message_dict]),
        "last_message": message_dict  # Actualizar también el último mensaje
    })

    return new_message


def get_temas_de_conversacion(id_conversation: str):
    doc_ref = db.collection(collection_name).document(id_conversation)
    doc = doc_ref.get()
    if doc.exists:
        doc.get("tema_iteracciones", [])
    return []


def get_conversaciones_de_usuario(id: str):
    conversaciones = []
    doc = db.collection(collection_name).where("sender_uid", "==", id).stream()
    for d in doc:
        data = d.to_dict()
        conversaciones.append(Conversation(**data))
    return conversaciones


def get_conversaciones_between_empleados(id_1: str, id_2: str):
    conversaciones = []
    doc1 = db.collection(collection_name).where("sender_uid", "==", id_1).where("reciever_uid", "==", id_2).stream()
    doc2 = db.collection(collection_name).where("sender_uid", "==", id_2).where("reciever_uid", "==", id_1).stream()

    for d in doc1:
        data = d.to_dict()
        data["id_conversation"] = d.id
        if not any(q.id == data["id_conversation"] for q in conversaciones):
            conversaciones.append(Conversation(**data))
    for d in doc2:
        data = d.to_dict()
        data["id_conversation"] = d.id
        if not any(q.id == data["id_conversation"] for q in conversaciones):
            conversaciones.append(Conversation(**data))

    return conversaciones


def add_tema_y_emociones(conversation: str, tema: TemaInteraccion) -> Conversation | None:
    doc_ref = db.collection(collection_name).document(conversation)
    doc = doc_ref.get()
    if doc.exists:
        data = doc.to_dict()
        if "tema_iteracciones" not in data:
            data["tema_iteracciones"] = []



        tema_dict = tema.model_dump()
        if isinstance(tema_dict.get("fecha"), date):
            tema_dict["fecha"] = tema_dict["fecha"].isoformat()

        # Añadir el nuevo tema
        data["tema_iteracciones"].append(tema_dict)

        doc_ref.update({
            "tema_iteracciones": firestore.ArrayUnion([tema_dict])
        })

        return Conversation(**data)
    return None
