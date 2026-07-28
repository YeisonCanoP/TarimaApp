from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import seed
from core.config import CORS_ORIGINS
from core.database import Base, SessionLocal, engine
from core.errores import ErrorNegocio, manejador_errores_negocio
from routers import auth, busqueda, calificaciones, eventos, solicitudes


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed.ejecutar(db)
    yield


app = FastAPI(
    title="Tarima API",
    description="Conecta artistas, logística y clientes de eventos musicales. Demo — Academia SoloRock.",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(ErrorNegocio, manejador_errores_negocio)

app.include_router(auth.router)
app.include_router(busqueda.router)
app.include_router(eventos.router)
app.include_router(solicitudes.router)
app.include_router(calificaciones.router)


@app.get("/", tags=["Salud"])
def raiz():
    return {"servicio": "Tarima API", "docs": "/docs"}
