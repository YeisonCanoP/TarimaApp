from sqlalchemy.orm import Session

from core import errores
from models.entidades import Usuario
from models.enums import TipoArtista, TipoServicio
from repositories import usuarios as repo_usuarios
from schemas.busqueda import ArtistaResultado, LogisticaResultado


def artistas(
    db: Session,
    genero: str | None,
    ciudad: str | None,
    tipo: TipoArtista | None,
    q: str | None,
) -> list[ArtistaResultado]:
    resultados = repo_usuarios.buscar_artistas(db, genero=genero, ciudad=ciudad, tipo=tipo, q=q)
    return [
        ArtistaResultado(
            usuario_id=usuario.id,
            nombre=usuario.nombre,
            ciudad=usuario.ciudad,
            foto_url=usuario.foto_url,
            tipo=perfil.tipo,
            generos=perfil.generos,
            tarifa_base=perfil.tarifa_base,
        )
        for usuario, perfil in resultados
    ]


def logistica(
    db: Session,
    tipo_servicio: TipoServicio | None,
    ciudad: str | None,
    q: str | None,
) -> list[LogisticaResultado]:
    resultados = repo_usuarios.buscar_logistica(db, tipo_servicio=tipo_servicio, ciudad=ciudad, q=q)
    return [
        LogisticaResultado(
            usuario_id=usuario.id,
            nombre=usuario.nombre,
            ciudad=usuario.ciudad,
            foto_url=usuario.foto_url,
            tipo_servicio=perfil.tipo_servicio,
            tarifa_base=perfil.tarifa_base,
        )
        for usuario, perfil in resultados
    ]


def perfil_detalle(db: Session, usuario_id: int) -> Usuario:
    usuario = repo_usuarios.por_id(db, usuario_id)
    if not usuario:
        raise errores.NoEncontrado("El perfil no existe")
    return usuario
