from pydantic import BaseModel, Field, field_validator

from models.enums import Rol, TipoArtista, TipoServicio
from schemas.calificaciones import ResumenCalificacion


class PerfilArtistaIn(BaseModel):
    tipo: TipoArtista
    generos: str
    descripcion: str
    tarifa_base: float = Field(ge=0)
    video_url: str | None = None


class PerfilLogisticaIn(BaseModel):
    servicios: list[TipoServicio] = Field(min_length=1)
    descripcion: str
    tarifa_base: float = Field(ge=0)


class RegistroIn(BaseModel):
    email: str
    password: str = Field(min_length=4)
    nombre: str
    rol: Rol
    ciudad: str
    foto_url: str | None = None
    perfil_artista: PerfilArtistaIn | None = None
    perfil_logistica: PerfilLogisticaIn | None = None


class LoginIn(BaseModel):
    email: str
    password: str


class PerfilArtistaOut(PerfilArtistaIn):
    id: int

    model_config = {"from_attributes": True}


class PerfilLogisticaOut(PerfilLogisticaIn):
    id: int

    model_config = {"from_attributes": True}

    @field_validator("servicios", mode="before")
    @classmethod
    def _separar(cls, valor):
        """En la base los servicios viven como texto separado por coma."""
        if isinstance(valor, str):
            return [s for s in valor.split(",") if s]
        return valor


class UsuarioOut(BaseModel):
    id: int
    email: str
    nombre: str
    rol: Rol
    ciudad: str
    foto_url: str | None
    perfil_artista: PerfilArtistaOut | None = None
    perfil_logistica: PerfilLogisticaOut | None = None
    calificacion: ResumenCalificacion = ResumenCalificacion()

    model_config = {"from_attributes": True}
