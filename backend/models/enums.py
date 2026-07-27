from enum import Enum


class Rol(str, Enum):
    CLIENTE = "CLIENTE"
    ARTISTA = "ARTISTA"
    LOGISTICA = "LOGISTICA"


class TipoArtista(str, Enum):
    SOLISTA = "SOLISTA"
    BANDA = "BANDA"


class TipoServicio(str, Enum):
    SONIDO = "SONIDO"
    TRANSPORTE = "TRANSPORTE"
    EQUIPOS = "EQUIPOS"


class TipoEvento(str, Enum):
    PRIVADO = "PRIVADO"
    PUBLICO = "PUBLICO"


class EstadoSolicitud(str, Enum):
    PENDIENTE = "PENDIENTE"
    ACEPTADA = "ACEPTADA"
    RECHAZADA = "RECHAZADA"
    COMPLETADA = "COMPLETADA"
    CANCELADA = "CANCELADA"


class AccionSolicitud(str, Enum):
    ACEPTAR = "ACEPTAR"
    RECHAZAR = "RECHAZAR"
    CANCELAR = "CANCELAR"
    COMPLETAR = "COMPLETAR"
