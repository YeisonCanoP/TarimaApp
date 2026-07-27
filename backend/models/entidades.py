from datetime import date, datetime, timezone

from sqlalchemy import Date, DateTime, Enum, Float, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from core.database import Base
from models.enums import EstadoSolicitud, Rol, TipoArtista, TipoEvento, TipoServicio


class Usuario(Base):
    __tablename__ = "usuarios"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    password: Mapped[str] = mapped_column(String(120))
    nombre: Mapped[str] = mapped_column(String(120))
    rol: Mapped[Rol] = mapped_column(Enum(Rol, native_enum=False, length=20))
    ciudad: Mapped[str] = mapped_column(String(80))
    foto_url: Mapped[str | None] = mapped_column(String(300), nullable=True)
    fecha_registro: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(timezone.utc))

    perfil_artista: Mapped["PerfilArtista | None"] = relationship(back_populates="usuario", uselist=False)
    perfil_logistica: Mapped["PerfilLogistica | None"] = relationship(back_populates="usuario", uselist=False)


class PerfilArtista(Base):
    __tablename__ = "perfiles_artista"

    id: Mapped[int] = mapped_column(primary_key=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"), unique=True)
    tipo: Mapped[TipoArtista] = mapped_column(Enum(TipoArtista, native_enum=False, length=20))
    generos: Mapped[str] = mapped_column(String(200))  # separados por coma: "rock,pop"
    descripcion: Mapped[str] = mapped_column(Text)
    tarifa_base: Mapped[float] = mapped_column(Float)
    video_url: Mapped[str | None] = mapped_column(String(300), nullable=True)

    usuario: Mapped[Usuario] = relationship(back_populates="perfil_artista")


class PerfilLogistica(Base):
    __tablename__ = "perfiles_logistica"

    id: Mapped[int] = mapped_column(primary_key=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"), unique=True)
    tipo_servicio: Mapped[TipoServicio] = mapped_column(Enum(TipoServicio, native_enum=False, length=20))
    descripcion: Mapped[str] = mapped_column(Text)
    tarifa_base: Mapped[float] = mapped_column(Float)

    usuario: Mapped[Usuario] = relationship(back_populates="perfil_logistica")


class Evento(Base):
    __tablename__ = "eventos"

    id: Mapped[int] = mapped_column(primary_key=True)
    cliente_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"))
    nombre: Mapped[str] = mapped_column(String(150))
    fecha: Mapped[date] = mapped_column(Date)
    lugar: Mapped[str] = mapped_column(String(200))
    tipo: Mapped[TipoEvento] = mapped_column(Enum(TipoEvento, native_enum=False, length=20))

    cliente: Mapped[Usuario] = relationship()
    solicitudes: Mapped[list["Solicitud"]] = relationship(back_populates="evento")


class Solicitud(Base):
    __tablename__ = "solicitudes"

    id: Mapped[int] = mapped_column(primary_key=True)
    evento_id: Mapped[int] = mapped_column(ForeignKey("eventos.id"))
    emisor_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"))
    receptor_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"))
    estado: Mapped[EstadoSolicitud] = mapped_column(Enum(EstadoSolicitud, native_enum=False, length=20), default=EstadoSolicitud.PENDIENTE)
    monto: Mapped[float | None] = mapped_column(Float, nullable=True)
    mensaje: Mapped[str | None] = mapped_column(Text, nullable=True)
    fecha_creacion: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(timezone.utc))

    evento: Mapped[Evento] = relationship(back_populates="solicitudes")
    emisor: Mapped[Usuario] = relationship(foreign_keys=[emisor_id])
    receptor: Mapped[Usuario] = relationship(foreign_keys=[receptor_id])
