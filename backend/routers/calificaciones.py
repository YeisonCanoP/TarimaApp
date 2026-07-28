from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.calificaciones import CalificacionIn, CalificacionOut
from services import calificacion_service

router = APIRouter(prefix="/calificaciones", tags=["Calificaciones"])


@router.post("", response_model=CalificacionOut, status_code=201)
def crear_calificacion(datos: CalificacionIn, db: Session = Depends(get_db)):
    calificacion = calificacion_service.crear(db, datos)
    return CalificacionOut(
        id=calificacion.id,
        solicitud_id=calificacion.solicitud_id,
        estrellas=calificacion.estrellas,
        comentario=calificacion.comentario,
        fecha_creacion=calificacion.fecha_creacion,
        autor_nombre=calificacion.autor.nombre,
        evento_nombre=calificacion.solicitud.evento.nombre,
    )


@router.get("", response_model=list[CalificacionOut])
def calificaciones_de_usuario(usuario_id: int, db: Session = Depends(get_db)):
    return calificacion_service.recibidas_por(db, usuario_id)
