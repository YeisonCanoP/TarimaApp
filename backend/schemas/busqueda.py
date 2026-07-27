from pydantic import BaseModel

from models.enums import TipoArtista, TipoServicio


class ArtistaResultado(BaseModel):
    """Tarjeta de resultado de búsqueda de artistas."""
    usuario_id: int
    nombre: str
    ciudad: str
    foto_url: str | None
    tipo: TipoArtista
    generos: str
    tarifa_base: float


class LogisticaResultado(BaseModel):
    """Tarjeta de resultado de búsqueda de logística."""
    usuario_id: int
    nombre: str
    ciudad: str
    foto_url: str | None
    tipo_servicio: TipoServicio
    tarifa_base: float
