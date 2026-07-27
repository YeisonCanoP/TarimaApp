from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.auth import LoginIn, RegistroIn, UsuarioOut
from services import auth_service

router = APIRouter(prefix="/auth", tags=["Autenticación"])


@router.post("/registro", response_model=UsuarioOut, status_code=201)
def registro(datos: RegistroIn, db: Session = Depends(get_db)):
    return auth_service.registrar(db, datos)


@router.post("/login", response_model=UsuarioOut)
def login(datos: LoginIn, db: Session = Depends(get_db)):
    return auth_service.login(db, datos.email, datos.password)
