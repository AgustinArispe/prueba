import httpx 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type

from tools.url import BASE_URL
from tools.url import BASE_URL

class ColaboracionInput(BaseModel):
    """Esquema de entrada para la herramienta historial_colaboracion."""
    emisor_id: str = Field(description="El ID del primer usuario (ej. 'user_123').")
    destinatario_id: str = Field(description="El ID del segundo usuario (ej. 'user_456').")

async def _obtener_equipos_de_usuario_async(usuario_id: str) -> list[str]:
    """Obtiene de forma asíncrona los IDs de los equipos a los que pertenece un usuario."""
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(f"{BASE_URL}/empleados/{usuario_id}")
            resp.raise_for_status() # Lanza una excepción para errores HTTP (4xx o 5xx)
            empleado = resp.json()
            return empleado.get("equipos", []) # Retorna la lista de IDs de equipo
        except httpx.HTTPStatusError as e:
            print(f"Error HTTP al obtener equipos del usuario {usuario_id}: {e.response.status_code} - {e.response.text}")
            return []
        except Exception as e:
            print(f"Error general al obtener equipos del usuario {usuario_id}: {str(e)}")
            return []

# --- Implementación de Herramienta (Clase BaseTool para control de Pydantic) ---

class HistorialColaboracionTool(BaseTool):
    """
    Herramienta para conocer el historial de colaboración entre dos empleados.
    Identifica en qué equipos han trabajado juntos.
    """
    name: str = "historial_colaboracion"
    description: str = (
        "Usa esta herramienta para obtener el historial de colaboración entre dos empleados, "
        "identificando en qué equipos han trabajado juntos. "
        "Es útil para analizar relaciones previas y entender si han colaborado antes, "
        "sin importar si la experiencia fue positiva o negativa. "
        "Requiere el 'emisor_id' (string) y 'destinatario_id' (string) como argumentos. "
        "Ejemplo de uso: historial_colaboracion(emisor_id='user_123', destinatario_id='user_456')"
    )
    args_schema: Type[BaseModel] = ColaboracionInput

    async def _arun(self, emisor_id: str, destinatario_id: str) -> str:
        """
        Ejecución asíncrona de la herramienta para obtener el historial de colaboración.
        """
        try:
            # Obtenemos los equipos de ambos usuarios de forma asíncrona
            equipos_emisor = await _obtener_equipos_de_usuario_async(emisor_id)
            equipos_destinatario = await _obtener_equipos_de_usuario_async(destinatario_id)

            colaboraciones = []
            for equipo_id_emisor in equipos_emisor:
                if equipo_id_emisor in equipos_destinatario:
                    colaboraciones.append({"equipo_id": equipo_id_emisor})

            if not colaboraciones:
                return f"No se encontró historial de colaboración entre {emisor_id} y {destinatario_id}."

            # Formatea el resultado como un string legible para el LLM
            respuesta_str = f"Historial de colaboración entre {emisor_id} y {destinatario_id}:\n"
            for c in colaboraciones:
                respuesta_str += f"- Equipo_ID: {c['equipo_id']}\n"
            
            return respuesta_str

        except Exception as e:
            print(f"Error en HistorialColaboracionTool: {str(e)}")
            return f"Hubo un error al obtener el historial de colaboración: {str(e)}"

    def _run(self, emisor_id: str, destinatario_id: str) -> str:
        """Método síncrono (no debe usarse en un entorno asíncrono)."""
        raise NotImplementedError("La herramienta historial_colaboracion está diseñada para uso asíncrono (_arun).")


"""
INFORMACION A OBTENER DE LA NARANJA MECANICA
Horas laborales
Uso:
Detectar sobrecarga laboral que pueda justificar una queja por estrés o maltrato.
Verificar si un usuario tiene espacio disponible para asumir nuevas tareas (cuando se evalúa la factibilidad de un pedido o reclamo).

Tareas en curso
Uso:
Saber en qué está trabajando actualmente un usuario.
Si dos usuarios comparten tareas activas → historial de colaboración actual.
Si un usuario tiene muchas tareas sin terminar → podría estar estresado, frustrado o desorganizado.

Proyectos compartidos
Uso:
Identificar si dos personas trabajaron juntas en el pasado o presente, aunque no hayan tenido conflictos registrados.
Verificar si un jefe es efectivamente líder de la persona que menciona una queja.

Skills y preferencias 
Uso:
Evaluar si una queja está justificada por incompatibilidad de habilidades o valores (por ejemplo, si alguien se queja de la falta de comunicación de un compañero, pero este no tiene desarrolladas soft skills).
Detectar si un trabajador está en un rol que no se ajusta a sus habilidades o preferencias.

Historial de tareas completadas 
Uso:
Verificar si un usuario cumple sus entregas → validar quejas de bajo rendimiento.
Contrastar quejas subjetivas con datos objetivos de productividad.

"""

