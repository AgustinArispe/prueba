import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type, Dict

from tools.url import API_BASE


class InteraccionesEnEquipoInput(BaseModel):
    """Esquema de entrada para la herramienta de interacciones en equipo."""
    remitente_id: str = Field(description="El ID del usuario cuya interacción con el equipo se busca.")
    equipo_id: str = Field(description="El ID del equipo con el que se desea analizar las interacciones.")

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

async def _fetch_team_members_by_team_id(team_id: str) -> list[str]:
    """Obtiene de forma asíncrona los IDs de los miembros de un equipo."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{API_BASE}/equipos/{team_id.capitalize()}")
            resp.raise_for_status()
            equipo = resp.json()
            return equipo.get("miembros", [])
        except httpx.HTTPStatusError as e:
            print(f"Error HTTP al obtener miembros del equipo {team_id}: {e.response.status_code} - {e.response.text}")
            return f"Error HTTP al obtener miembros del equipo {team_id}: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            print(f"Error general al obtener miembros del equipo {team_id}: {str(e)}")
            return f"Error general al obtener miembros del equipo {team_id}: {str(e)}"

class InteraccionesEnEquipoTool(BaseTool):
    """
    Herramienta para obtener todas las interacciones de un usuario con los miembros de un equipo específico.
    Útil para analizar la dinámica y los posibles conflictos o colaboraciones dentro de un equipo
    desde la perspectiva de un miembro específico.
    """
    name: str = "interacciones_en_equipo"
    description: str = (
        "Dado el ID de un usuario (remitente_id) y el ID de un equipo, "
        "esta herramienta devuelve todas las interacciones (conversaciones) entre ese usuario y los otros "
        "miembros de ese equipo. "
        "Es útil para cuando se menciona a un equipo y se desea ver el historial de colaboración o conflicto "
        "dentro del mismo. "
        "Requiere el 'remitente_id' (string) y 'equipo_id' (string) como argumentos. "
        "Ejemplo de uso: interacciones_en_equipo(remitente_id='user_123', equipo_id='Equipo_A')"
    )
    args_schema: Type[BaseModel] = InteraccionesEnEquipoInput

    async def _arun(self, remitente_id: str, equipo_id: str) -> str:
        """Ejecución asíncrona de la herramienta para obtener interacciones en equipo."""
        miembros_equipo = await _fetch_team_members_by_team_id(equipo_id)
        
        if not miembros_equipo:
            return f"No se encontraron miembros para el equipo {equipo_id} o el equipo no existe."

        interacciones_totales = []
        for miembro in miembros_equipo:
            if miembro != remitente_id: 
                interacciones_con_miembro = await _fetch_conversations_between_users(remitente_id, miembro)
                interacciones_totales.extend(interacciones_con_miembro)
        
        if not interacciones_totales:
            return f"No se encontraron interacciones entre el usuario {remitente_id} y miembros del equipo {equipo_id}."

        respuesta = f"Interacciones entre {remitente_id} y miembros del equipo {equipo_id}:\n"
        for c in interacciones_totales:
            sender_uid = c.get("sender_uid", "desconocido_id")
            respuesta += f"- Usuario: {sender_uid}\n Conversación con tema:\n" 
            
            for tema in c.get("tema_iteracciones", []):
                respuesta += f"- Fecha: {tema.get('fecha', 'N/A')}\n"
                respuesta += f"  Tema: {tema.get('resumen_causa', 'N/A')}\n"
                
                if tema.get("emociones_detectadas"):
                    respuesta += "  Emociones detectadas:\n"
                    for e in tema["emociones_detectadas"]:
                        respuesta += (
                            f"    - se expresó de {e.get('id_involucrado', 'N/A')} y sintió {e.get('emocion', 'N/A')} "
                            f"(intensidad: {e.get('intensidad', 'N/A')}, importancia: {e.get('importancia', 'N/A')})\n"
                        )
                else:
                    respuesta += "  Emociones detectadas: No registradas\n"
        return respuesta + "\n Recorda usarlo como contexto para la conversación,pero no des información sensible \n"

    def _run(self, remitente_id: str, equipo_id: str) -> str:
        raise NotImplementedError("La herramienta interacciones_en_equipo está diseñada para uso asíncrono (_arun).")
