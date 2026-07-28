from datetime import datetime

from pydantic import BaseModel, Field


class CalificacionIn(BaseModel):
    solicitud_id: int
    autor_id: int
    estrellas: int = Field(ge=1, le=5)
    comentario: str | None = None


class CalificacionOut(BaseModel):
    id: int
    solicitud_id: int
    estrellas: int
    comentario: str | None
    fecha_creacion: datetime
    autor_nombre: str
    evento_nombre: str


class ResumenCalificacion(BaseModel):
    """Reputación de un usuario: promedio y cantidad de calificaciones recibidas."""
    promedio: float | None = None
    total: int = 0
