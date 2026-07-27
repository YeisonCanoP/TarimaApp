from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.eventos import EventoIn, EventoOut
from services import evento_service

router = APIRouter(prefix="/eventos", tags=["Eventos"])


@router.post("", response_model=EventoOut, status_code=201)
def crear_evento(datos: EventoIn, db: Session = Depends(get_db)):
    return evento_service.crear(db, datos)


@router.get("", response_model=list[EventoOut])
def eventos_de_cliente(cliente_id: int, db: Session = Depends(get_db)):
    return evento_service.de_cliente(db, cliente_id)
