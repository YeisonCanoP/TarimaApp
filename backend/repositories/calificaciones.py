from sqlalchemy import func, select
from sqlalchemy.orm import Session

from models.entidades import Calificacion


def crear(db: Session, calificacion: Calificacion) -> Calificacion:
    db.add(calificacion)
    db.commit()
    db.refresh(calificacion)
    return calificacion


def existe(db: Session, solicitud_id: int, autor_id: int) -> bool:
    consulta = select(Calificacion.id).where(
        Calificacion.solicitud_id == solicitud_id,
        Calificacion.autor_id == autor_id,
    )
    return db.scalar(consulta) is not None


def recibidas_por(db: Session, receptor_id: int) -> list[Calificacion]:
    consulta = (
        select(Calificacion)
        .where(Calificacion.receptor_id == receptor_id)
        .order_by(Calificacion.fecha_creacion.desc())
    )
    return list(db.scalars(consulta))


def resumen_de(db: Session, receptor_id: int) -> tuple[float | None, int]:
    """(promedio, total) de las calificaciones recibidas por un usuario."""
    consulta = select(func.avg(Calificacion.estrellas), func.count(Calificacion.id)).where(
        Calificacion.receptor_id == receptor_id
    )
    promedio, total = db.execute(consulta).one()
    return (round(promedio, 1) if promedio is not None else None, total or 0)


def resumen_de_varios(db: Session, receptor_ids: list[int]) -> dict[int, tuple[float | None, int]]:
    """Resumen para una lista de usuarios, en una sola consulta (para los resultados de búsqueda)."""
    if not receptor_ids:
        return {}
    consulta = (
        select(
            Calificacion.receptor_id,
            func.avg(Calificacion.estrellas),
            func.count(Calificacion.id),
        )
        .where(Calificacion.receptor_id.in_(receptor_ids))
        .group_by(Calificacion.receptor_id)
    )
    return {
        receptor_id: (round(promedio, 1) if promedio is not None else None, total)
        for receptor_id, promedio, total in db.execute(consulta).all()
    }
