from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.solicitudes import RespuestaSolicitudIn, SolicitudIn, SolicitudOut
from services import solicitud_service

router = APIRouter(prefix="/solicitudes", tags=["Solicitudes"])


@router.post("", response_model=SolicitudOut, status_code=201)
def crear_solicitud(datos: SolicitudIn, db: Session = Depends(get_db)):
    return solicitud_service.crear(db, datos)


@router.get("", response_model=list[SolicitudOut])
def solicitudes_de_usuario(usuario_id: int, db: Session = Depends(get_db)):
    return solicitud_service.de_usuario(db, usuario_id)


@router.patch("/{solicitud_id}", response_model=SolicitudOut)
def responder_solicitud(solicitud_id: int, datos: RespuestaSolicitudIn, db: Session = Depends(get_db)):
    return solicitud_service.responder(db, solicitud_id, datos.usuario_id, datos.accion, datos.monto)
