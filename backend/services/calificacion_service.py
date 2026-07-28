"""Reglas de las calificaciones: solo sobre trabajos completados, solo entre
las partes involucradas y una sola vez por solicitud."""
from sqlalchemy.orm import Session

from core import errores
from models.entidades import Calificacion
from models.enums import EstadoSolicitud
from repositories import calificaciones as repo_calificaciones
from repositories import solicitudes as repo_solicitudes
from schemas.calificaciones import CalificacionIn, CalificacionOut, ResumenCalificacion


def crear(db: Session, datos: CalificacionIn) -> Calificacion:
    solicitud = repo_solicitudes.por_id(db, datos.solicitud_id)
    if not solicitud:
        raise errores.NoEncontrado("La solicitud no existe")

    # Solo se califica un trabajo que efectivamente se realizó
    if solicitud.estado != EstadoSolicitud.COMPLETADA:
        raise errores.TransicionInvalida("Solo puedes calificar una solicitud completada")

    if datos.autor_id not in (solicitud.emisor_id, solicitud.receptor_id):
        raise errores.NoAutorizado("Solo las partes de la solicitud pueden calificar")

    if repo_calificaciones.existe(db, solicitud.id, datos.autor_id):
        raise errores.TransicionInvalida("Ya calificaste esta solicitud")

    # El receptor de la calificación es siempre la contraparte
    receptor_id = (
        solicitud.receptor_id if datos.autor_id == solicitud.emisor_id else solicitud.emisor_id
    )

    calificacion = Calificacion(
        solicitud_id=solicitud.id,
        autor_id=datos.autor_id,
        receptor_id=receptor_id,
        estrellas=datos.estrellas,
        comentario=(datos.comentario or "").strip() or None,
    )
    return repo_calificaciones.crear(db, calificacion)


def recibidas_por(db: Session, usuario_id: int) -> list[CalificacionOut]:
    return [
        CalificacionOut(
            id=c.id,
            solicitud_id=c.solicitud_id,
            estrellas=c.estrellas,
            comentario=c.comentario,
            fecha_creacion=c.fecha_creacion,
            autor_nombre=c.autor.nombre,
            evento_nombre=c.solicitud.evento.nombre,
        )
        for c in repo_calificaciones.recibidas_por(db, usuario_id)
    ]


def resumen_de(db: Session, usuario_id: int) -> ResumenCalificacion:
    promedio, total = repo_calificaciones.resumen_de(db, usuario_id)
    return ResumenCalificacion(promedio=promedio, total=total)


def pendientes_de_calificar(db: Session, usuario_id: int) -> set[int]:
    """Ids de solicitudes COMPLETADAS del usuario que aún no ha calificado."""
    completadas = [
        s for s in repo_solicitudes.de_usuario(db, usuario_id)
        if s.estado == EstadoSolicitud.COMPLETADA
    ]
    return {
        s.id for s in completadas if not repo_calificaciones.existe(db, s.id, usuario_id)
    }
