from base_agent import AgenteBase
from langchain.tools import BaseTool
from typing import List, Optional
from langchain.memory import ConversationBufferMemory

class AgentePersistencia:
    def __init__(self, user_id: str, conv_id: str, tools: List[BaseTool],memory:Optional[ConversationBufferMemory] = None, system_message: Optional[str] = None):
        self.agent = AgenteBase(user_id = user_id,
                conv_id = conv_id,
                tools=tools,
                memory=memory ,
                system_message_content = system_message)
    
    async def guardar(self, prompt: str) -> str:
        return await self.agent.responder(prompt)