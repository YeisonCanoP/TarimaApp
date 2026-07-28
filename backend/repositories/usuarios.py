from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from models.entidades import PerfilArtista, PerfilLogistica, Usuario
from models.enums import Rol, TipoArtista, TipoServicio


def por_id(db: Session, usuario_id: int) -> Usuario | None:
    return db.get(Usuario, usuario_id)


def por_email(db: Session, email: str) -> Usuario | None:
    return db.scalar(select(Usuario).where(Usuario.email == email))


def crear(db: Session, usuario: Usuario) -> Usuario:
    db.add(usuario)
    db.commit()
    db.refresh(usuario)
    return usuario


def buscar_artistas(
    db: Session,
    genero: str | None = None,
    ciudad: str | None = None,
    tipo: TipoArtista | None = None,
    q: str | None = None,
) -> list[tuple[Usuario, PerfilArtista]]:
    consulta = select(Usuario, PerfilArtista).join(PerfilArtista).where(Usuario.rol == Rol.ARTISTA)
    if genero:
        consulta = consulta.where(PerfilArtista.generos.ilike(f"%{genero}%"))
    if ciudad:
        consulta = consulta.where(Usuario.ciudad.ilike(f"%{ciudad}%"))
    if tipo:
        consulta = consulta.where(PerfilArtista.tipo == tipo)
    if q:
        consulta = consulta.where(or_(Usuario.nombre.ilike(f"%{q}%"), PerfilArtista.descripcion.ilike(f"%{q}%")))
    return list(db.execute(consulta.order_by(Usuario.nombre)).all())


def buscar_logistica(
    db: Session,
    tipo_servicio: TipoServicio | None = None,
    ciudad: str | None = None,
    q: str | None = None,
) -> list[tuple[Usuario, PerfilLogistica]]:
    consulta = select(Usuario, PerfilLogistica).join(PerfilLogistica).where(Usuario.rol == Rol.LOGISTICA)
    if tipo_servicio:
        # servicios es texto separado por coma: basta con que contenga el buscado
        consulta = consulta.where(PerfilLogistica.servicios.contains(tipo_servicio.value))
    if ciudad:
        consulta = consulta.where(Usuario.ciudad.ilike(f"%{ciudad}%"))
    if q:
        consulta = consulta.where(or_(Usuario.nombre.ilike(f"%{q}%"), PerfilLogistica.descripcion.ilike(f"%{q}%")))
    return list(db.execute(consulta.order_by(Usuario.nombre)).all())
