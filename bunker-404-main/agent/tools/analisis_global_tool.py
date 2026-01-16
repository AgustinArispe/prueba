import httpx 
import json 
from langchain.tools import BaseTool
from pydantic import BaseModel, Field
from typing import Type, List, Dict



# Importa funciones auxiliares de otros módulos de tools

from tools.identificar_equipo_por_nombre_tool import identificar_equipo_por_nombre_func
from tools.miembros_equipo_tool import obtener_miembros_equipo_func
from tools.interacciones_entre_usuarios_tool import _fetch_conversations_between_users
from tools.url import BASE_URL



# --- Definición de Esquemas de Entrada (Pydantic BaseModel) ---

class AnalizarTemperaturaEquipoInput(BaseModel):
    """Esquema de entrada para la herramienta de análisis de temperatura emocional del equipo."""
    nombre_equipo: str = Field(description="El nombre del equipo a analizar (ej. 'Equipo Alfa').")

# --- Funciones de Lógica Auxiliares para llamadas a la API (asíncronas) ---
# Estas funciones simulan los módulos 'Complaint' y 'Relationship' si aún no tienen API dedicadas.

async def obtener_quejas_entre(user1_id: str, user2_id: str) -> List[Dict]:
    """
    Simula la obtención asíncrona de quejas entre dos usuarios desde una API.
    Ajusta esta URL y el formato de respuesta según tu implementación real.
    """
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{BASE_URL}/quejas/{user1_id}/{user2_id}")
            response.raise_for_status()
            # Asume que la respuesta es una lista de objetos de queja
            return response.json()
        except httpx.HTTPStatusError as e:
            #print(f"Error HTTP al obtener quejas entre {user1_id} y {user2_id}: {e.response.status_code} - {e.response.text}")
            return f"Error HTTP al obtener quejas entre {user1_id} y {user2_id}: {e.response.status_code} - {e.response.text}"
        except Exception as e:
            #print(f"Error general al obtener quejas entre {user1_id} y {user2_id}: {str(e)}")
            return f"Error general al obtener quejas entre {user1_id} y {user2_id}: {str(e)}"

async def _fetch_relationship_between_users_api(user1_id: str, user2_id: str) -> str:
    """
    Simula la obtención asíncrona de la relación entre dos usuarios desde una API.
    Ajusta esta URL y el formato de respuesta según tu implementación real.
    """
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(f"{BASE_URL}/empleados/relacion/{user1_id}/{user2_id}")
            response.raise_for_status()
            # Asume que la respuesta es un string con el resumen de la relación o un objeto JSON
            relacion_data = response.json()
            if isinstance(relacion_data, dict) and "resumen" in relacion_data:
                return relacion_data["resumen"]
            return str(relacion_data) # O manejar un formato más específico
        except httpx.HTTPStatusError as e:
            return "No se pudo obtener la relación."
        except Exception as e:
            return "No se pudo obtener la relación."


# --- Implementación de Herramienta (Clase BaseTool para control de Pydantic) ---

class ObtenerTemperaturaEmocionalTool(BaseTool):
    return_direct: bool = False
    """
    Herramienta para obtener un análisis general del clima laboral dentro de un equipo.
    Este análisis se basa en las quejas, relaciones e interacciones registradas entre sus miembros.
    """
    name: str = "obtener_temperatura_emocional_equipo"
    description: str = (
        "Devuelve un análisis general del clima laboral (ej. 'saludable', 'tenso', 'frágil', 'desconectado') "
        "dentro de un equipo, a partir de las quejas, relaciones e interacciones registradas entre sus miembros. "
        "La respuesta incluye un resumen, el total de quejas, interacciones negativas y relaciones detectadas. "
        "Requiere el NOMBRE del equipo (string) como argumento. "
        "Úsalo cuando el usuario quiera saber cómo se siente un equipo o si hay tensión dentro del mismo. "
        "SOLO CUANDO EL USUARIO QUIERA SABER SOBRE UN EQUIPO"
        "Ejemplo de uso: obtener_temperatura_emocional_equipo(nombre_equipo='Equipo Beta')"
    )
    args_schema: Type[BaseModel] = AnalizarTemperaturaEquipoInput
    
    async def _run(self, nombre_equipo: str) -> str:
        """
        Ejecución asíncrona de la herramienta para analizar la temperatura emocional del equipo.
        """
        # 1. Identificar el ID del equipo por nombre
        equipo_data_json = await identificar_equipo_por_nombre_func(nombre_equipo)

        if not equipo_data_json or "No se encontró" in equipo_data_json:
            return json.dumps({"resumen": f"No se encontró un equipo con el nombre '{nombre_equipo}'."})
        
        try:
            equipo_list = json.loads(equipo_data_json)
        except json.JSONDecodeError:
            return f"Error al decodificar la respuesta del equipo '{nombre_equipo}'."


        equipo = equipo_list[0]
        equipo_id = equipo.get("id")


        # 2. Obtener miembros del equipo
        miembros = await obtener_miembros_equipo_func(equipo_id)
        
        if not miembros:
            return json.dumps({"resumen": "No se encontraron miembros para este equipo."})

        total_quejas = 0
        quejas_detalle = []
        total_interacciones = 0
        interacciones_negativas = 0
        relaciones_resumen = [] #

        for i, m1_id in enumerate(miembros):
            for m2_id in miembros[i+1:]:
                if m1_id != m2_id:
                    # Quejas entre ellos
                    quejas_data = await obtener_quejas_entre(m1_id, m2_id)
                    quejas_list_filtradas = []
                    for q in quejas_data:
                        if isinstance(q, dict) and 'texto' in q and q['texto'] and \
                           "no hay quejas" not in q['texto'].lower() and \
                           "error" not in q['texto'].lower() and \
                           "no se pudo" not in q['texto'].lower():
                            quejas_list_filtradas.append(q['texto']) 
                    
                    total_quejas += len(quejas_list_filtradas)
                    quejas_detalle.extend(quejas_list_filtradas)

                    # Relación
                    relacion_str = await _fetch_relationship_between_users_api(m1_id, m2_id)
                    relaciones_resumen.append(relacion_str)

                    # Interacciones
                    interacciones_list = await _fetch_conversations_between_users(m1_id, m2_id)
                    total_interacciones += len(interacciones_list)
                    for conv in interacciones_list:
                        for tema in conv.get("tema_iteracciones", []):
                            if tema.get("emociones_detectadas"):
                                for e in tema["emociones_detectadas"]:
                                    emocion_tipo = e.get("emocion", "").lower()
                                    if emocion_tipo in ["enojo", "frustracion", "tristeza", "molestia", "desmotivacion", "desanimo", "irritacion"]:
                                        interacciones_negativas += 1
        
        # Análisis básico
        estado = "desconocido"
        if len(miembros) > 1: 
            if total_quejas > len(miembros):
                estado = "tenso"
            elif total_interacciones > 0 and interacciones_negativas / total_interacciones > 0.5:
                estado = "frágil"
            elif total_interacciones < len(miembros) * 2: # Heuristic: Pocas interacciones en general
                estado = "desconectado"
            else:
                estado = "saludable"
        else: # Si solo hay un miembro, el estado es neutral
            estado = "neutral"

        resumen_texto = f"El equipo tiene un clima {estado}. Se detectaron {total_quejas} quejas internas, "
        resumen_texto += f"con {interacciones_negativas} interacciones negativas sobre {total_interacciones} interacciones conversacionales totales. "
        
        if relaciones_resumen:
            relaciones_unicas = list(set(relaciones_resumen))
            resumen_texto += "Las relaciones laborales muestran: " + ", ".join(relaciones_unicas) + "."
        
        # Filtrar datos antes de retornar
        quejas_filtradas = list(set([q.strip() for q in quejas_detalle if q.strip()]))
        relaciones_filtradas = list(set([
              r.strip() for r in relaciones_resumen 
              if r.strip() and "no se pudo obtener" not in r.lower()
        ]))

        resultado_dict = {
            "estado_general_clima_laboral": estado,
            "resumen_analisis": resumen_texto,
            "detalles_quejas": quejas_filtradas, # Añadir detalle de quejas para el LLM
            "total_quejas_internas": total_quejas,
            "interacciones_negativas_detectadas": interacciones_negativas,
            "total_interacciones_conversacionales": total_interacciones,
            "resumen_relaciones_laborales": relaciones_filtradas # Lista de los strings de resumen de relaciones
        }

        resultado_json = json.dumps(resultado_dict, ensure_ascii=False)
        if not resultado_json.strip():
            resultado_json = "No se obtuvo información para el análisis."
        return resultado_json

    async def _arun(self, nombre_equipo: str) -> str:
        return await self._run(nombre_equipo)



  