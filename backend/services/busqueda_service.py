from sqlalchemy.orm import Session

from core import errores
from models.entidades import Usuario
from models.enums import TipoArtista, TipoServicio
from repositories import calificaciones as repo_calificaciones
from repositories import usuarios as repo_usuarios
from schemas.busqueda import ArtistaResultado, LogisticaResultado
from schemas.calificaciones import ResumenCalificacion


def _resumen(mapa: dict[int, tuple[float | None, int]], usuario_id: int) -> ResumenCalificacion:
    promedio, total = mapa.get(usuario_id, (None, 0))
    return ResumenCalificacion(promedio=promedio, total=total)


def artistas(
    db: Session,
    genero: str | None,
    ciudad: str | None,
    tipo: TipoArtista | None,
    q: str | None,
) -> list[ArtistaResultado]:
    resultados = repo_usuarios.buscar_artistas(db, genero=genero, ciudad=ciudad, tipo=tipo, q=q)
    reputacion = repo_calificaciones.resumen_de_varios(db, [u.id for u, _ in resultados])
    return [
        ArtistaResultado(
            usuario_id=usuario.id,
            nombre=usuario.nombre,
            ciudad=usuario.ciudad,
            foto_url=usuario.foto_url,
            tipo=perfil.tipo,
            generos=perfil.generos,
            tarifa_base=perfil.tarifa_base,
            calificacion=_resumen(reputacion, usuario.id),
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
    reputacion = repo_calificaciones.resumen_de_varios(db, [u.id for u, _ in resultados])
    return [
        LogisticaResultado(
            usuario_id=usuario.id,
            nombre=usuario.nombre,
            ciudad=usuario.ciudad,
            foto_url=usuario.foto_url,
            servicios=[s for s in perfil.servicios.split(",") if s],
            tarifa_base=perfil.tarifa_base,
            calificacion=_resumen(reputacion, usuario.id),
        )
        for usuario, perfil in resultados
    ]


def perfil_detalle(db: Session, usuario_id: int) -> Usuario:
    usuario = repo_usuarios.por_id(db, usuario_id)
    if not usuario:
        raise errores.NoEncontrado("El perfil no existe")
    # Se adjunta la reputación para que UsuarioOut la exponga
    promedio, total = repo_calificaciones.resumen_de(db, usuario_id)
    usuario.calificacion = ResumenCalificacion(promedio=promedio, total=total)
    return usuario
