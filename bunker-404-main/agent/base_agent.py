from langchain.agents import initialize_agent, AgentType
from config import llm as llm_model
from langchain.tools import BaseTool
from typing import List, Optional
from langchain.memory import ConversationBufferMemory
from langchain.prompts import MessagesPlaceholder
from langchain.prompts import ChatPromptTemplate, SystemMessagePromptTemplate, HumanMessagePromptTemplate, MessagesPlaceholder

import logging



class AgenteBase:

    def __init__(
        self,
        user_id: str,
        conv_id: str,
        tools: List[BaseTool], 
        memory: Optional[ConversationBufferMemory] = None, 
        system_message_content: Optional[str] = None, 
        agent_type: AgentType = AgentType.STRUCTURED_CHAT_ZERO_SHOT_REACT_DESCRIPTION,
        
        
    ):

        self.user_id = user_id
        self.conv_id = conv_id
        self.llm = llm_model 
        self.tools = tools
        self.memory = memory 
        self.agent_type = agent_type
        
        agent_kwargs ={ "prompt": ChatPromptTemplate.from_messages([
            SystemMessagePromptTemplate.from_template(system_message_content),
            MessagesPlaceholder(variable_name="chat_history"),
            HumanMessagePromptTemplate.from_template("{input}")
         ])}

        self.agent_executor = initialize_agent(
            tools=self.tools,
            llm=self.llm,
            agent=self.agent_type, 
            verbose=True,
            memory=self.memory,
            agent_kwargs=agent_kwargs,
            handle_parsing_errors=True
        )

    async def responder(self, prompt: str) -> str:
        try:
            mensaje = "conversacion hasta el momento:"
            for msg in self.memory.chat_memory.messages:
               mensaje += f"{msg.type.upper()}: {msg.content}\n"
            mensaje += "input:" + prompt 
            response = await self.agent_executor.ainvoke( {
                "input": mensaje
                }) 
            return response.get("output", "No pude procesar la respuesta.")
        except Exception as e:
            print(f"Error en AgenteBase.responder: {e}")
            return "Hubo un error al procesar tu solicitud."  