from datetime import date

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from models.entidades import Evento, Solicitud
from models.enums import EstadoSolicitud


def por_id(db: Session, solicitud_id: int) -> Solicitud | None:
    return db.get(Solicitud, solicitud_id)


def de_usuario(db: Session, usuario_id: int) -> list[Solicitud]:
    """Solicitudes donde el usuario es emisor o receptor, recientes primero."""
    consulta = (
        select(Solicitud)
        .where(or_(Solicitud.emisor_id == usuario_id, Solicitud.receptor_id == usuario_id))
        .order_by(Solicitud.fecha_creacion.desc())
    )
    return list(db.scalars(consulta))


def aceptada_en_evento(db: Session, evento_id: int, receptor_id: int) -> Solicitud | None:
    """Solicitud ACEPTADA que un usuario tiene como receptor dentro de un evento."""
    consulta = select(Solicitud).where(
        Solicitud.evento_id == evento_id,
        Solicitud.receptor_id == receptor_id,
        Solicitud.estado == EstadoSolicitud.ACEPTADA,
    )
    return db.scalar(consulta)


def aceptadas_en_fecha(db: Session, receptor_id: int, fecha: date) -> list[Solicitud]:
    """Solicitudes ACEPTADAS del receptor cuyos eventos caen en la fecha dada (regla de agenda)."""
    consulta = (
        select(Solicitud)
        .join(Evento)
        .where(
            Solicitud.receptor_id == receptor_id,
            Solicitud.estado == EstadoSolicitud.ACEPTADA,
            Evento.fecha == fecha,
        )
    )
    return list(db.scalars(consulta))


def crear(db: Session, solicitud: Solicitud) -> Solicitud:
    db.add(solicitud)
    db.commit()
    db.refresh(solicitud)
    return solicitud


def guardar(db: Session, solicitud: Solicitud) -> Solicitud:
    db.commit()
    db.refresh(solicitud)
    return solicitud
