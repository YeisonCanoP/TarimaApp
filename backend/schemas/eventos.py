from datetime import date

from pydantic import BaseModel

from models.enums import TipoEvento


class EventoIn(BaseModel):
    cliente_id: int
    nombre: str
    fecha: date
    lugar: str
    tipo: TipoEvento


class EventoOut(BaseModel):
    id: int
    cliente_id: int
    nombre: str
    fecha: date
    lugar: str
    tipo: TipoEvento

    model_config = {"from_attributes": True}
