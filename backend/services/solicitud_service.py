"""Reglas de negocio de las solicitudes: quién puede solicitar a quién,
transiciones de estado y la regla de agenda."""
from sqlalchemy.orm import Session

from core import errores
from models.entidades import Solicitud
from models.enums import AccionSolicitud, EstadoSolicitud, Rol
from repositories import calificaciones as repo_calificaciones
from repositories import eventos as repo_eventos
from repositories import solicitudes as repo_solicitudes
from repositories import usuarios as repo_usuarios
from schemas.solicitudes import SolicitudIn


def crear(db: Session, datos: SolicitudIn) -> Solicitud:
    emisor = repo_usuarios.por_id(db, datos.emisor_id)
    receptor = repo_usuarios.por_id(db, datos.receptor_id)
    evento = repo_eventos.por_id(db, datos.evento_id)
    if not emisor or not receptor:
        raise errores.NoEncontrado("El emisor o el receptor no existe")
    if not evento:
        raise errores.NoEncontrado("El evento no existe")

    # Regla 6: nadie se solicita a sí mismo
    if emisor.id == receptor.id:
        raise errores.RolInvalido("No puedes enviarte una solicitud a ti mismo")

    # Reglas 2, 3 y 4: cadena cliente → artista → logística
    if emisor.rol == Rol.CLIENTE:
        if receptor.rol != Rol.ARTISTA:
            raise errores.RolInvalido("Un cliente solo puede solicitar artistas")
        if evento.cliente_id != emisor.id:
            raise errores.NoAutorizado("Solo puedes crear solicitudes en tus propios eventos")
    elif emisor.rol == Rol.ARTISTA:
        if receptor.rol != Rol.LOGISTICA:
            raise errores.RolInvalido("Un artista solo puede solicitar servicios de logística")
        if not repo_solicitudes.aceptada_en_evento(db, evento.id, emisor.id):
            raise errores.NoAutorizado(
                "Solo puedes coordinar logística en eventos donde tu participación ya fue aceptada"
            )
    else:
        raise errores.RolInvalido("Un actor logístico no envía solicitudes, solo las recibe")

    solicitud = Solicitud(
        evento_id=evento.id,
        emisor_id=emisor.id,
        receptor_id=receptor.id,
        monto=datos.monto,
        mensaje=datos.mensaje,
    )
    return repo_solicitudes.crear(db, solicitud)


# Regla 5: transiciones válidas y quién puede ejecutarlas
_TRANSICIONES = {
    AccionSolicitud.ACEPTAR: (EstadoSolicitud.PENDIENTE, EstadoSolicitud.ACEPTADA),
    AccionSolicitud.RECHAZAR: (EstadoSolicitud.PENDIENTE, EstadoSolicitud.RECHAZADA),
    AccionSolicitud.CANCELAR: (EstadoSolicitud.ACEPTADA, EstadoSolicitud.CANCELADA),
    AccionSolicitud.COMPLETAR: (EstadoSolicitud.ACEPTADA, EstadoSolicitud.COMPLETADA),
}


def responder(
    db: Session,
    solicitud_id: int,
    usuario_id: int,
    accion: AccionSolicitud,
    monto: float | None = None,
) -> Solicitud:
    solicitud = repo_solicitudes.por_id(db, solicitud_id)
    if not solicitud:
        raise errores.NoEncontrado("La solicitud no existe")

    es_receptor = usuario_id == solicitud.receptor_id
    es_parte = usuario_id in (solicitud.emisor_id, solicitud.receptor_id)

    if accion in (AccionSolicitud.ACEPTAR, AccionSolicitud.RECHAZAR):
        if not es_receptor:
            raise errores.NoAutorizado("Solo quien recibe la solicitud puede aceptarla o rechazarla")
    elif not es_parte:
        raise errores.NoAutorizado("Solo las partes de la solicitud pueden modificarla")

    estado_requerido, estado_nuevo = _TRANSICIONES[accion]
    if solicitud.estado != estado_requerido:
        raise errores.TransicionInvalida(
            f"No se puede {accion.value.lower()} una solicitud en estado {solicitud.estado.lower()}"
        )

    # Regla 7: agenda — no aceptar dos compromisos para la misma fecha
    if accion == AccionSolicitud.ACEPTAR:
        ocupadas = repo_solicitudes.aceptadas_en_fecha(db, solicitud.receptor_id, solicitud.evento.fecha)
        if any(s.id != solicitud.id for s in ocupadas):
            raise errores.AgendaOcupada("Ya tienes un compromiso aceptado para esa fecha")
        # Regla 8: el monto queda fijado al aceptar (el receptor puede confirmarlo o ajustarlo)
        if monto is not None:
            solicitud.monto = monto

    solicitud.estado = estado_nuevo
    guardada = repo_solicitudes.guardar(db, solicitud)
    # Al completarse queda habilitada la calificación para quien acaba de actuar
    guardada.puede_calificar = (
        guardada.estado == EstadoSolicitud.COMPLETADA
        and not repo_calificaciones.existe(db, guardada.id, usuario_id)
    )
    return guardada


def de_usuario(db: Session, usuario_id: int) -> list[Solicitud]:
    if not repo_usuarios.por_id(db, usuario_id):
        raise errores.NoEncontrado("El usuario no existe")
    solicitudes = repo_solicitudes.de_usuario(db, usuario_id)
    for solicitud in solicitudes:
        solicitud.puede_calificar = (
            solicitud.estado == EstadoSolicitud.COMPLETADA
            and not repo_calificaciones.existe(db, solicitud.id, usuario_id)
        )
    return solicitudes
