"""Excepciones de negocio y su traducción a respuestas HTTP uniformes.

Los services lanzan estas excepciones sin saber que HTTP existe; el manejador
registrado en main.py las convierte en {"error": CODIGO, "mensaje": texto}.
"""
from fastapi import Request
from fastapi.responses import JSONResponse


class ErrorNegocio(Exception):
    status = 400
    codigo = "ERROR_NEGOCIO"

    def __init__(self, mensaje: str):
        self.mensaje = mensaje


class NoEncontrado(ErrorNegocio):
    status = 404
    codigo = "NO_ENCONTRADO"


class CredencialesInvalidas(ErrorNegocio):
    status = 401
    codigo = "CREDENCIALES_INVALIDAS"


class EmailYaRegistrado(ErrorNegocio):
    status = 409
    codigo = "EMAIL_YA_REGISTRADO"


class RolInvalido(ErrorNegocio):
    status = 400
    codigo = "ROL_INVALIDO"


class AgendaOcupada(ErrorNegocio):
    status = 409
    codigo = "AGENDA_OCUPADA"


class TransicionInvalida(ErrorNegocio):
    status = 409
    codigo = "TRANSICION_INVALIDA"


class NoAutorizado(ErrorNegocio):
    status = 403
    codigo = "NO_AUTORIZADO"


async def manejador_errores_negocio(request: Request, exc: ErrorNegocio) -> JSONResponse:
    return JSONResponse(status_code=exc.status, content={"error": exc.codigo, "mensaje": exc.mensaje})
