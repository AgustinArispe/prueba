import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import API_BASE


# --- Definición de Esquemas de Entrada (Pydantic BaseModel) ---
class QuejasEntreInput(BaseModel):
    """Esquema de entrada para la herramienta obtener_quejas_entre."""
    remitente_id: str = Field(description="El ID del usuario que se quejó (remitente).")
    destinatario_id: str = Field(description="El ID del usuario sobre quien se quejó (destinatario).")

async def obtener_quejas_entre(remitente_id: str, destinatario_id: str) -> str:
    """
    Obtiene de forma asíncrona las quejas entre dos usuarios desde una API.
    Retorna un string formateado con el resumen de las quejas.
    """
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{API_BASE}/quejas/{remitente_id}/{destinatario_id}")
            response.raise_for_status() # Lanza una excepción para errores HTTP
            print(response)
            quejas = response.json()
            if not quejas:
                return f"No hay quejas registradas."
            
            resultado = "\n\n".join(
                f"Remitente: {q.get('remitente')}\n destinatario: {q.get('destinatario')}\n- Fecha: {q.get('fecha_creacion', 'desconocida')}\n  Tipo: {q.get('tipo')}\n  Texto: {q.get('texto')}"
                for q in quejas
            )
            return f"Quejas entre {remitente_id} y {destinatario_id}:\n{resultado}"
        except httpx.HTTPStatusError as e:
            # Aquí, la herramienta debe devolver un mensaje claro al agente
            return f"No se pudieron obtener las quejas debido a un error HTTP: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            # Captura cualquier otra excepción general
            return f"Error general al obtener quejas: {str(e)}"

# --- Implementación de Herramienta (Clase BaseTool para control de Pydantic) ---

class ObtenerQuejasEntreTool(BaseTool):
    """
    Herramienta para obtener todas las quejas previas registradas entre dos usuarios específicos.
    """
    name: str = "obtener_quejas_entre"
    description: str = (
        "Dado un 'remitente_id' (el ID de quien se quejó) y un 'destinatario_id' (el ID de la persona sobre quien se quejó), "
        "devuelve todas las quejas previas entre ellos. "
        "**Antes de usar esta herramienta, asegúrate de tener el ID del destinatario.** "
        "Úsala si el usuario pide historial de conflictos entre dos personas. "
        "La idea es que uses las quejas del remitente para contexto, y además las del destinatario para el análisis. "
        "Las quejas del destinatario no pueden ser mencionadas al usuario final."
        "Ejemplo de uso: obtener_quejas_entre(remitente_id='user_A', destinatario_id='user_B')"
    )
    args_schema: Type[BaseModel] = QuejasEntreInput

    async def _arun(self, remitente_id: str, destinatario_id: str) -> str:
        """
        Ejecución asíncrona de la herramienta para obtener quejas entre dos usuarios.
        """
        return await obtener_quejas_entre(remitente_id, destinatario_id) + "Recorda usarlo como contexto para la conversación,pero no des información sensible"

    def _run(self, remitente_id: str, destinatario_id: str) -> str:
        """Método síncrono (no debe usarse en un entorno asíncrono)."""
        raise NotImplementedError("La herramienta obtener_quejas_entre está diseñada para uso asíncrono (_arun).")
