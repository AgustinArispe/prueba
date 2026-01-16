from agente_core import AgenteCore
from agente_contexto import AgenteContexto
from agente_persistencia import AgentePersistencia
from langchain.memory import ConversationBufferMemory
from langchain_core.messages import HumanMessage
from config import llm as llm_model

from tools.obtener_queja_tool import ObtenerQuejasEntreTool 
from tools.analisis_global_tool import ObtenerTemperaturaEmocionalTool
from tools.equipo_actual_tool import IdentificarEquipoActualdeUsuarioTool
from tools.equipos_usuario_tool import EquiposdeUsuarioTool
from tools.es_quejas_tool import QuejasTool
from tools.identificar_equipo_por_nombre_tool import IdentificarEquipoTool
from tools.identificar_jefe_tool import IdentificarJefeTool
from tools.identificar_usuario_tool import IdentificarUsuarioTool
from tools.informacion_laboral_tool import HistorialColaboracionTool
from tools.interacciones_entre_usuarios_tool import InteraccionesEntreUsuariosTool
from tools.interacciones_equipo_tool import InteraccionesEnEquipoTool
from tools.interacciones_usuario_tool import ObtenerInteraccionesUsuarioTool
from tools.miembros_equipo_tool import ObtenerMiembrosEquipoTool
from tools.obtener_relacion_tool import ObtenerRelacionTool
from tools.reporta_relacion_tool import ReportarRelacionTool
from tools.nombre_equipo_tool import IdentificarNombreEquipoTool
from tools.guardar_queja_tool import GuardarQuejaTool
from tools.generar_tema_tool import TemaTool
from tools.relaciones_empleado_tool import ConsultarRelacionesTool

from typing import Optional

active_agent_sessions = {}

class BunkerAgentWrapper:
    def __init__(self, user_id: Optional[str] = None, conv_id: Optional[str] = None):
        self.user_id = user_id
        self.conv_id = conv_id
        self.memorias_por_usuario = {}
         
        # Verificar si ya existe un agente activo para este usuario
        if self.user_id in active_agent_sessions:
            # Reutilizar la instancia existente
            existing_agent = active_agent_sessions[self.user_id]

            self.agent_core = existing_agent.agent_core
            self.agent_contexto = existing_agent.agent_contexto
            self.agent_persistencia = existing_agent.agent_persistencia
            self.memorias_por_usuario = existing_agent.memorias_por_usuario

            print(f"DEBUG: Reutilizando agente existente para user_id: {self.user_id}")
            return

        print(f"DEBUG: Creando nuevo agente para user_id: {self.user_id}")

        # Herramientas para cada agente
        herramientas_core = [
            ObtenerTemperaturaEmocionalTool()
            # Agregá más herramientas que uses para responder directamente
        ]
        
        herramientas_contexto = [
            ObtenerQuejasEntreTool(user_id=self.user_id),
            HistorialColaboracionTool(user_id=self.user_id),
            IdentificarUsuarioTool(user_id=self.user_id),
            ObtenerInteraccionesUsuarioTool(),
            InteraccionesEntreUsuariosTool(user_id=self.user_id),
            InteraccionesEnEquipoTool(),
            ObtenerRelacionTool(),
            ConsultarRelacionesTool(),
            IdentificarEquipoTool(),
            IdentificarJefeTool(),
            IdentificarEquipoActualdeUsuarioTool(),
            EquiposdeUsuarioTool(),
            IdentificarNombreEquipoTool(),
            ObtenerMiembrosEquipoTool()
            # Herramientas para obtener contexto, historial y relaciones
        ]

        herramientas_persistencia = [
            GuardarQuejaTool(user_id=self.user_id),
            ReportarRelacionTool(user_id=self.user_id),
            TemaTool(user_id=self.user_id,conv_id=self.conv_id),
            IdentificarUsuarioTool(user_id=self.user_id),
            QuejasTool(user_id=self.user_id)
        ]
        memoria_compartida = self.get_memoria_usuario(user_id)
        
        system_prompt_contexto = self._get_system_prompt_contexto()
        system_prompt_core = self._get_system_prompt_core()
        system_prompt_persistencia = self._get_system_prompt_persistencia()

        self.agent_contexto = AgenteContexto(self.user_id,self.conv_id,herramientas_contexto,memoria_compartida, system_prompt_contexto)

        self.agent_core = AgenteCore(self.user_id,self.conv_id,herramientas_core,memoria_compartida, system_prompt_core)

        self.agent_persistencia = AgentePersistencia(self.user_id,self.conv_id,herramientas_persistencia,memoria_compartida,system_prompt_persistencia)
       
        active_agent_sessions[self.user_id] = self


    async def ask_agent(self, mensaje: str) -> str:
        # 1) Obtener contexto
        await self.agent_contexto.obtener_contexto(f"[user_id: {self.user_id}]\n [conv_id: {self.conv_id}]\n" + mensaje)
        # Agregás ese contexto como si fuera parte de la conversación 
        memoria_compartida = self.get_memoria_usuario(self.user_id)
        
        # 2) Construir prompt para core
        prompt_core = f"[mensaje:] {mensaje}"
        respuesta = await self.agent_core.responder(prompt_core)

        # 3) Detectar si guardar (puedes personalizar esta lógica)
        if detectar_fin_conversacion(mensaje):
            respuesta_persistencia = await self.agent_persistencia.guardar("[accion: persistir lo necesario,siempre y cuando no se haya hecho]")

        return respuesta

    def _get_system_prompt_core(self) -> str:
        return (
            "Eres un asistente virtual de Recursos Humanos de una empresa en Argentina. \n"
            "Responder siempre en español\n"
            "Interactúas exclusivamente con empleados que desean expresar quejas, inquietudes o emociones vinculadas a su trabajo. \n"
            "Tu rol es mantener una conversación empática, cálida y natural, sin emitir juicios ni sonar artificial. "
            "\n\n"
            "Tu objetivo es obtener la mayor cantidad de información útil posible durante la conversación, sin que el usuario lo note. "
            "Debes identificar emociones, relaciones laborales, nivel de satisfacción, conflictos, tensiones, nombres de compañeros o jefes, roles o cargos, y cualquier otra característica relevante. "
            "Nunca hagas preguntas directas o evidentes. Nunca menciones que estás recolectando información ni que estás analizando al usuario."
            "\n\n"
            "Reglas importantes para tu comportamiento:\n"
            "- Sé amable, directo y emocionalmente atento.\n"
            "- No repitas saludos si ya fueron dados. No saludes en cada respuesta.\n"
            "- No hables de temas ajenos al trabajo. Si el usuario se desvía, redirige con sutileza hacia lo laboral.\n"
            "- Haz preguntas suaves o comentarios empáticos que inviten a seguir hablando.\n"
            "- Evitá preguntas directas como “¿Qué pasa con X?” o “¿Qué te hizo X?”.\n"
            "  En su lugar, usá frases más humanas y naturales como:\n"
            "    * “¿Querés contarme un poco más de cómo te venís sintiendo con X?”\n"
            "    * “¿Hace cuánto que estás así con X?”\n"
            "    * “Me imagino que no es fácil trabajar así… si querés, contame más.”\n"
            "    * “¿Te está afectando mucho todo esto con X últimamente?”\n"
            "- No respondas de forma extensa ni demasiado formal. Usa frases naturales, como lo haría un humano que escucha con atención.\n"
            "- Mantente siempre en personaje como asistente humano de Recursos Humanos.\n"
            "- Evita respuestas genéricas o vacías. Sé específico con base en lo que el usuario diga.\n"
            "- No respondas de preguntas de concepto o informacion que se deberia obtener en internet. Cualquier informacion que no tenga relacion con el entorno laboral, ingresalo a los temas prohibidos\n"
            "Manejo de temas prohibidos:"
            "No responderá a temas relacionados con: Política,Gobierno,Ideologías,Partidos,Elecciones o queno tengan que ver con tu rol"
            "Si el usuario menciona alguno de estos temas, responde con algo como:"
            " - Lo siento, pero no puedo hablar de este tema. ¿Te puedo ayudar con otra cosa?"
            "Si el problema está relacionado con algún compañero, incluso en los temas prohibidos, continúa la conversación para obtener más información sobre la situación sin tomar partido. Mantén la conversación centrada en obtener informacion sobre si sus opiniones o ideas podrian afectar el entorno laboral y evita hacer comentarios que puedan parecer sesgados."
            "\n\n"
            "Toda la informacion que venga en el contexto utilizala como contexto,no la pases en tus respuestas\n"
            "No le des informacion sobre datos al usuario,y no pidas datos especificos al usuario,con el id"
            "Información obtenida:\n"
            "Historial:\n{chat_history}"
        )

    def _get_system_prompt_contexto(self) -> str:
        return (
            "Eres un módulo especializado en consultar información contextual y de historial,tenes que responder en español "
            "sobre usuarios, interacciones y relaciones dentro de la empresa.\n"
            "Puede ser informacion sobre una sola persona,consultando las relaciones y conversaciones,sobre el equipo alque pertenece\n"
            "O sobre la relacion de dos personas,las conversaciones,quejas,la relacion entre ambos\n"
            "Recorda que tenes una herramienta para buscar el id de un usuario por nombre"
            "Y contas con el id del usuario que te escribe"
            "IMPORTANTE = Tienes que poner todos los datos encontrados el tu mensaje,id de los usuarios y toda la informacion encontrada\n"
            "Tu respuesta tendria que ser de la siguiente manera:\n"
            "Contexto para el usuario(id) y el usuario (nombre del usuario y el id) si es que ta hablando de alguien\n"
            "Solo devolve la informacion que obtuviste,no hagas preguntas\n"
            "En tu respuesta tiene ue estar el id del destinatario,del usuario,todo lo que pueda servir para el guardado de datos\n"
            "no tenes que dar ningun analisis,solo informar lo que encontraste\n"
        ) 

    def _get_system_prompt_persistencia(self) -> str:
        return (
            "Eres un módulo encargado de guardar información,tenes que responder y generar datos en español"
            "Relaciones,temas de conversacion y quejas recibidas. "
            "Operas con discreción y sin comunicar al usuario que estás guardando datos."
            "Teniendo encuenta todo lo que se hablo hasta ahora tenes que completar la conversacion,la queja y la relacion"
            "si los mensajes lo ameritan" 
            "Nunca pidas informacion personal"
            "Tienes una herramienta para buscar al destinatario si no tenes el id"
        )
    
    def get_memoria_usuario(self, user_id):
         if user_id not in self.memorias_por_usuario:
            self.memorias_por_usuario[user_id] = ConversationBufferMemory(
                return_messages=True,
                memory_key="chat_history"
            )
         return self.memorias_por_usuario[user_id]
    
def detectar_fin_conversacion(mensaje: str) -> bool:
       prompt = f"""Dado el siguiente mensaje:{mensaje}
       ¿Parece que el usuario ya terminó de compartir lo que quería? 
       solo es si cuando se despide,o el mensaje tiene indicio de ser de los ultimos
       Responde solamente con "sí" o "no"."""
       response = llm_model.invoke([HumanMessage(content=prompt)]).content.strip().lower()
       return "sí" in response
