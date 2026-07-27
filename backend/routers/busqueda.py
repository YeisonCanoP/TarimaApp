from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from core.database import get_db
from models.enums import TipoArtista, TipoServicio
from schemas.auth import UsuarioOut
from schemas.busqueda import ArtistaResultado, LogisticaResultado
from services import busqueda_service

router = APIRouter(tags=["Búsqueda"])


@router.get("/artistas", response_model=list[ArtistaResultado])
def buscar_artistas(
    genero: str | None = None,
    ciudad: str | None = None,
    tipo: TipoArtista | None = None,
    q: str | None = None,
    db: Session = Depends(get_db),
):
    return busqueda_service.artistas(db, genero, ciudad, tipo, q)


@router.get("/logistica", response_model=list[LogisticaResultado])
def buscar_logistica(
    tipo_servicio: TipoServicio | None = None,
    ciudad: str | None = None,
    q: str | None = None,
    db: Session = Depends(get_db),
):
    return busqueda_service.logistica(db, tipo_servicio, ciudad, q)


@router.get("/perfiles/{usuario_id}", response_model=UsuarioOut)
def perfil(usuario_id: int, db: Session = Depends(get_db)):
    return busqueda_service.perfil_detalle(db, usuario_id)
