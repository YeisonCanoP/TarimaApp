from pydantic import BaseModel, Field

from models.enums import Rol, TipoArtista, TipoServicio


class PerfilArtistaIn(BaseModel):
    tipo: TipoArtista
    generos: str
    descripcion: str
    tarifa_base: float = Field(ge=0)
    video_url: str | None = None


class PerfilLogisticaIn(BaseModel):
    tipo_servicio: TipoServicio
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


class UsuarioOut(BaseModel):
    id: int
    email: str
    nombre: str
    rol: Rol
    ciudad: str
    foto_url: str | None
    perfil_artista: PerfilArtistaOut | None = None
    perfil_logistica: PerfilLogisticaOut | None = None

    model_config = {"from_attributes": True}
