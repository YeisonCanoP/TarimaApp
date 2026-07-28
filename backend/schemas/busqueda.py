from pydantic import BaseModel

from models.enums import TipoArtista, TipoServicio
from schemas.calificaciones import ResumenCalificacion


class ArtistaResultado(BaseModel):
    """Tarjeta de resultado de búsqueda de artistas."""
    usuario_id: int
    nombre: str
    ciudad: str
    foto_url: str | None
    tipo: TipoArtista
    generos: str
    tarifa_base: float
    calificacion: ResumenCalificacion


class LogisticaResultado(BaseModel):
    """Tarjeta de resultado de búsqueda de logística."""
    usuario_id: int
    nombre: str
    ciudad: str
    foto_url: str | None
    servicios: list[TipoServicio]
    tarifa_base: float
    calificacion: ResumenCalificacion
