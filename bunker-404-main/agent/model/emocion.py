from pydantic import BaseModel

class EmocionDetectada(BaseModel):
    id_involucrado: str
    emocion: str
    intensidad: int
    importancia: int

    class Config:
        arbitrary_types_allowed = True

