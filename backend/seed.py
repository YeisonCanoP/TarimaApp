"""Datos de demo: los 6 perfiles del documento de la entrega (Academia SoloRock)
más el evento "Boda de Juan Pablo" con la cadena de solicitudes a medio camino,
igual que en los storyboards. Se ejecuta al arrancar si la base está vacía."""
from datetime import date, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from models.entidades import Evento, PerfilArtista, PerfilLogistica, Solicitud, Usuario
from models.enums import EstadoSolicitud, Rol, TipoArtista, TipoEvento, TipoServicio


def ejecutar(db: Session) -> None:
    if db.scalar(select(Usuario).limit(1)):
        return

    daniel = Usuario(
        email="daniel@tarima.co", password="demo1234", nombre="Daniel Restrepo",
        rol=Rol.ARTISTA, ciudad="Envigado",
        perfil_artista=PerfilArtista(
            tipo=TipoArtista.SOLISTA, generos="rock,acústico,pop",
            descripcion="Cantante y guitarrista solista. Repertorio versátil para eventos privados y bares.",
            tarifa_base=450000, video_url="https://youtube.com/@danielrestrepo",
        ),
    )
    valeria = Usuario(
        email="valeria@tarima.co", password="demo1234", nombre="Los Vértices (Valeria Ospina)",
        rol=Rol.ARTISTA, ciudad="Medellín",
        perfil_artista=PerfilArtista(
            tipo=TipoArtista.BANDA, generos="rock,indie",
            descripcion="Banda de rock emergente de cuatro integrantes. Show enérgico para bares y festivales.",
            tarifa_base=1200000, video_url="https://youtube.com/@losvertices",
        ),
    )
    andres = Usuario(
        email="andres@tarima.co", password="demo1234", nombre="Andrés Muñoz",
        rol=Rol.LOGISTICA, ciudad="Medellín",
        perfil_logistica=PerfilLogistica(
            tipo_servicio=TipoServicio.SONIDO,
            descripcion="Sonidista independiente con equipo propio. 10 años de experiencia en eventos en vivo.",
            tarifa_base=350000,
        ),
    )
    carolina = Usuario(
        email="carolina@tarima.co", password="demo1234", nombre="Carolina Zapata",
        rol=Rol.LOGISTICA, ciudad="Itagüí",
        perfil_logistica=PerfilLogistica(
            tipo_servicio=TipoServicio.EQUIPOS,
            descripcion="Alquiler de tarimas, luces y transporte de equipos. Entrega, montaje y retiro incluidos.",
            tarifa_base=800000,
        ),
    )
    juan_pablo = Usuario(
        email="juanpablo@tarima.co", password="demo1234", nombre="Juan Pablo Álvarez",
        rol=Rol.CLIENTE, ciudad="Medellín",
    )
    marcela = Usuario(
        email="marcela@tarima.co", password="demo1234", nombre="Marcela Herrera",
        rol=Rol.CLIENTE, ciudad="Medellín",
    )

    db.add_all([daniel, valeria, andres, carolina, juan_pablo, marcela])
    db.flush()

    # Storyboard del perfil 5: la boda, con el artista ya aceptado
    boda = Evento(
        cliente_id=juan_pablo.id, nombre="Boda de Juan Pablo",
        fecha=date.today() + timedelta(days=30), lugar="Finca en El Retiro",
        tipo=TipoEvento.PRIVADO,
    )
    db.add(boda)
    db.flush()

    db.add_all([
        # Cliente → artista: aceptada (monto fijado al aceptar)
        Solicitud(
            evento_id=boda.id, emisor_id=juan_pablo.id, receptor_id=daniel.id,
            estado=EstadoSolicitud.ACEPTADA, monto=450000,
            mensaje="Hola Daniel, queremos música acústica para la ceremonia y la recepción.",
        ),
        # Artista → sonidista: pendiente (Daniel coordina la logística de su toque)
        Solicitud(
            evento_id=boda.id, emisor_id=daniel.id, receptor_id=andres.id,
            estado=EstadoSolicitud.PENDIENTE, monto=350000,
            mensaje="Andrés, ¿me acompañas con el sonido en esta boda? Es en El Retiro.",
        ),
    ])
    db.commit()
