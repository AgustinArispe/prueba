import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type, Dict

from tools.url import BASE_URL, API_BASE


class DosUsuariosInput(BaseModel):
    """Esquema de entrada para herramientas que requieren dos IDs de usuario."""
    emisor_id: str = Field(description="El ID del primer usuario en la interacción.")
    destinatario_id: str = Field(description="El ID del segundo usuario en la interacción.")

async def _fetch_conversations_between_users(usuario_a: str, usuario_b: str) -> list[Dict]:
    """Obtiene de forma asíncrona las interacciones entre dos usuarios."""
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{API_BASE}/conversations/usuario/{usuario_a}/{usuario_b}")
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            print(f"Error HTTP al obtener interacciones entre usuarios {usuario_a} y {usuario_b}: {e.response.status_code} - {e.response.text}")
            return f"Error HTTP al obtener interacciones entre usuarios {usuario_a} y {usuario_b}: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            print(f"Error general al obtener interacciones entre usuarios {usuario_a} y {usuario_b}: {str(e)}")
            return f"Error general al obtener interacciones entre usuarios {usuario_a} y {usuario_b}: {str(e)}"

class InteraccionesEntreUsuariosTool(BaseTool):
    """
    Herramienta para obtener las interacciones y conversaciones entre dos usuarios específicos.
    Útil para analizar conflictos o relaciones pasadas entre dos empleados,
    viendo los temas y emociones involucradas en sus conversaciones mutuas.
    """
    name: str = "interacciones_entre_usuarios"
    description: str = (
        "Usa esta herramienta para obtener un resumen detallado de las conversaciones "
        "y temas de interacción específicos entre dos usuarios, dados sus IDs. "
        "Identifica los temas, las emociones detectadas y las fechas de esas interacciones mutuas. "
        "Es ideal para analizar conflictos o relaciones pasadas entre dos empleados específicos. "
        "Requiere el 'emisor_id' (string) y 'destinatario_id' (string) como argumentos. "
        "Ejemplo de uso: interacciones_entre_usuarios(emisor_id='user_123', destinatario_id='user_456')"
    )
    args_schema: Type[BaseModel] = DosUsuariosInput

    async def _arun(self, emisor_id: str, destinatario_id: str) -> str:
        """Ejecución asíncrona de la herramienta para obtener interacciones entre dos usuarios."""
        interacciones = await _fetch_conversations_between_users(emisor_id, destinatario_id)

        if not interacciones:
            return "No se encontraron interacciones entre los usuarios."

        resumen = f"Interacciones entre {emisor_id} y {destinatario_id}:\n"
        for c in interacciones:
            sender_uid = c.get("sender_uid", "desconocido_id")
            resumen += f"- Usuario: {sender_uid}\n Conversación con tema:\n"
            
            for tema in c.get("tema_iteracciones", []):
                resumen += f"- Fecha: {tema.get('fecha', 'N/A')}\n"
                resumen += f"  Tema: {tema.get('resumen_causa', 'N/A')}\n"
                
                if tema.get("emociones_detectadas"):
                    resumen += "  Emociones detectadas:\n"
                    for e in tema["emociones_detectadas"]:
                        resumen += (
                            f"    - se expresó de {e.get('id_involucrado', 'N/A')} y sintió {e.get('emocion', 'N/A')} "
                            f"(intensidad: {e.get('intensidad', 'N/A')}, importancia: {e.get('importancia', 'N/A')})\n"
                        )
                else:
                    resumen += "  Emociones detectadas: No registradas\n"
        return resumen + "\n Recorda usarlo como contexto para la conversación,pero no des información sensible \n"

    def _run(self, emisor_id: str, destinatario_id: str) -> str:
        raise NotImplementedError("La herramienta interacciones_entre_usuarios está diseñada para uso asíncrono (_arun).")
