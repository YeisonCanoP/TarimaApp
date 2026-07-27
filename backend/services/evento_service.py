from sqlalchemy.orm import Session

from core import errores
from models.entidades import Evento
from models.enums import Rol
from repositories import eventos as repo_eventos
from repositories import usuarios as repo_usuarios
from schemas.eventos import EventoIn


def crear(db: Session, datos: EventoIn) -> Evento:
    cliente = repo_usuarios.por_id(db, datos.cliente_id)
    if not cliente:
        raise errores.NoEncontrado("El cliente no existe")
    # Regla 2: solo los clientes crean eventos
    if cliente.rol != Rol.CLIENTE:
        raise errores.RolInvalido("Solo un cliente puede crear eventos")
    return repo_eventos.crear(db, Evento(**datos.model_dump()))


def de_cliente(db: Session, cliente_id: int) -> list[Evento]:
    return repo_eventos.por_cliente(db, cliente_id)
