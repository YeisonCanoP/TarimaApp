from datetime import date, datetime

from pydantic import BaseModel, Field

from models.enums import AccionSolicitud, EstadoSolicitud, Rol


class SolicitudIn(BaseModel):
    evento_id: int
    emisor_id: int
    receptor_id: int
    monto: float | None = Field(default=None, ge=0)
    mensaje: str | None = None


class RespuestaSolicitudIn(BaseModel):
    """Acción sobre una solicitud existente. usuario_id identifica quién actúa (demo sin tokens).
    monto solo aplica al ACEPTAR: el receptor confirma o ajusta el valor acordado (regla 8)."""
    usuario_id: int
    accion: AccionSolicitud
    monto: float | None = Field(default=None, ge=0)


class UsuarioResumen(BaseModel):
    id: int
    nombre: str
    rol: Rol
    foto_url: str | None

    model_config = {"from_attributes": True}


class EventoResumen(BaseModel):
    id: int
    nombre: str
    fecha: date
    lugar: str

    model_config = {"from_attributes": True}


class SolicitudOut(BaseModel):
    id: int
    estado: EstadoSolicitud
    monto: float | None
    mensaje: str | None
    fecha_creacion: datetime
    evento: EventoResumen
    emisor: UsuarioResumen
    receptor: UsuarioResumen
    # true si está COMPLETADA y quien consulta todavía no la ha calificado
    puede_calificar: bool = False

    model_config = {"from_attributes": True}
