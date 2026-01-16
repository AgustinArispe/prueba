import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type, Dict

from tools.url import API_BASE


# --- Definición de Esquemas de Entrada (Pydantic BaseModel) ---
class UsuarioIDInput(BaseModel):
    """Esquema de entrada para herramientas que requieren un ID de usuario."""
    usuario_id: str = Field(description="El identificador único del usuario (ID).")

# --- Funciones de Lógica Auxiliares para llamadas a la API (asíncronas) ---
# Estas funciones encapsulan las llamadas HTTP directas para mayor legibilidad.

async def _fetch_conversations_for_user(usuario_id: str) -> list[Dict]:
    """Obtiene de forma asíncrona todas las conversaciones de un usuario."""
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{API_BASE}/conversations/usuario/{usuario_id}")
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            print(f"Error HTTP al consultar las conversaciones del usuario {usuario_id}: {e.response.status_code} - {e.response.text}")
            return f"Error HTTP al consultar las conversaciones del usuario {usuario_id}: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            print(f"Error general al consultar las conversaciones del usuario {usuario_id}: {str(e)}")
            return f"Error general al consultar las conversaciones del usuario {usuario_id}: {str(e)}"

class ObtenerInteraccionesUsuarioTool(BaseTool):
    """
    Herramienta para obtener un resumen de todas las interacciones previas de un usuario.
    Incluye temas conversados, emociones detectadas hacia el destinatario y fechas.
    Útil para entender el historial conductual y emocional general del usuario.
    """
    name: str = "obtener_interacciones_usuario"
    description: str = (
        "Usa esta herramienta para obtener un resumen detallado de todas las interacciones "
        "y conversaciones previas de un usuario, dado su ID. "
        "La información incluye temas conversados, emociones detectadas (intensidad e importancia) "
        "hacia el destinatario de la conversación, y fechas. "
        "Es ideal para tener más contexto sobre el historial conductual y emocional del usuario, "
        "especialmente para las emociones identificadas en conversaciones anteriores. "
        "Requiere el 'usuario_id' (string) como argumento. "
        "Ejemplo de uso: obtener_interacciones_usuario(usuario_id='user_123')"
    )
    args_schema: Type[BaseModel] = UsuarioIDInput

    async def _arun(self, usuario_id: str) -> str:
        """Ejecución asíncrona de la herramienta para obtener interacciones de un usuario."""
        conversaciones = await _fetch_conversations_for_user(usuario_id)
        
        if not conversaciones:
            return f"No se encontraron interacciones para el usuario {usuario_id}."

        resultado = f"Interacciones del usuario {usuario_id}:\n"
        for c in conversaciones:
            reciever_name = c.get("reciever_name", "desconocido")
            reciever_uid = c.get("reciever_uid", "desconocido_id")
            resultado += f"\n Conversación destinada a {reciever_name} (ID: {reciever_uid}):\n"
            
            for tema in c.get("tema_iteracciones", []):
                emociones_list = [
                    f"{e.get('emocion')} (intensidad: {e.get('intensidad')}, importancia: {e.get('importancia')})"
                    for e in tema.get("emociones_detectadas", []) if e.get("id_involucrado") == reciever_uid
                ]
                emociones_str = ", ".join(emociones_list) or 'No registradas'

                resultado += (
                    f"- Fecha: {tema.get('fecha', 'N/A')}\n"
                    f"  Tema: {tema.get('resumen_causa', 'N/A')}\n"
                    f"  Emociones hacia {reciever_name}: {emociones_str}\n"
                )
            resultado += "\n"
        
        return resultado + "\n Recorda usarlo como contexto para la conversación,pero no des información sensible \n"

    def _run(self, usuario_id: str) -> str:
        raise NotImplementedError("La herramienta obtener_interacciones_usuario está diseñada para uso asíncrono (_arun).")
