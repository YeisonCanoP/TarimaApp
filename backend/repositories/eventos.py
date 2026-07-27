from sqlalchemy import select
from sqlalchemy.orm import Session

from models.entidades import Evento


def por_id(db: Session, evento_id: int) -> Evento | None:
    return db.get(Evento, evento_id)


def por_cliente(db: Session, cliente_id: int) -> list[Evento]:
    return list(db.scalars(select(Evento).where(Evento.cliente_id == cliente_id).order_by(Evento.fecha)))


def crear(db: Session, evento: Evento) -> Evento:
    db.add(evento)
    db.commit()
    db.refresh(evento)
    return evento
