from sqlalchemy.orm import Session

from core import errores
from models.entidades import PerfilArtista, PerfilLogistica, Usuario
from models.enums import Rol
from repositories import usuarios as repo_usuarios
from schemas.auth import RegistroIn


def registrar(db: Session, datos: RegistroIn) -> Usuario:
    if repo_usuarios.por_email(db, datos.email):
        raise errores.EmailYaRegistrado("Ya existe una cuenta con ese correo")

    # Regla 1: el rol determina qué perfil debe acompañar al registro
    if datos.rol == Rol.ARTISTA and not datos.perfil_artista:
        raise errores.RolInvalido("Un artista debe incluir su perfil artístico")
    if datos.rol == Rol.LOGISTICA and not datos.perfil_logistica:
        raise errores.RolInvalido("Un actor logístico debe incluir su perfil de servicios")

    usuario = Usuario(
        email=datos.email,
        password=datos.password,  # demo: sin hash, la app es un prototipo funcional
        nombre=datos.nombre,
        rol=datos.rol,
        ciudad=datos.ciudad,
        foto_url=datos.foto_url,
    )
    if datos.rol == Rol.ARTISTA:
        usuario.perfil_artista = PerfilArtista(**datos.perfil_artista.model_dump())
    if datos.rol == Rol.LOGISTICA:
        perfil = datos.perfil_logistica.model_dump()
        perfil["servicios"] = ",".join(s.value for s in datos.perfil_logistica.servicios)
        usuario.perfil_logistica = PerfilLogistica(**perfil)

    return repo_usuarios.crear(db, usuario)


def login(db: Session, email: str, password: str) -> Usuario:
    usuario = repo_usuarios.por_email(db, email)
    if not usuario or usuario.password != password:
        raise errores.CredencialesInvalidas("Correo o contraseña incorrectos")
    return usuario
