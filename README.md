# Tarima

Plataforma móvil que conecta **artistas**, **actores logísticos** (sonido, transporte, equipos) y **clientes** de eventos de música en vivo en Medellín. Demo funcional del proyecto de la Academia de Música SoloRock.

- **App móvil**: React Native + Expo (TypeScript, Expo Router) — [`app/`](app/)
- **Backend**: Python + FastAPI + SQLAlchemy + SQLite — [`backend/`](backend/)
- Diseño, modelo de datos y plan de trabajo: [PLAN.md](PLAN.md)

## Ejecutar el backend

```bash
cd backend
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt     # Windows (en Linux/Mac: .venv/bin/pip)
.venv/Scripts/python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

La API queda en `http://localhost:8000` y la documentación interactiva en `http://localhost:8000/docs`.
Al arrancar con la base vacía se cargan los datos de demo (6 perfiles del documento de la entrega). Todas las cuentas de demo usan la contraseña `demo1234` (p. ej. `daniel@tarima.co`).

Con Docker: `docker compose up backend`.

## Ejecutar la app

La app usa **Expo SDK 54**, compatible con la versión de Expo Go publicada en las tiendas.

```bash
cd app
npm install
npx expo start        # escanea el QR con Expo Go
```

El computador y el celular deben estar conectados a la misma red Wi-Fi. Si la conexión LAN falla, usa `npx expo start --tunnel`.

Para probar desde el celular, apunta la app al backend de tu PC creando `app/.env`:

```
EXPO_PUBLIC_API_URL=http://<IP-de-tu-PC>:8000
```

También corre en navegador con `npm run web`.

## Arquitectura

Backend en capas con dependencia en una sola dirección — `routers → services → repositories → models`:

- `routers/` — capa HTTP: traduce requests, sin lógica de negocio.
- `services/` — todas las reglas de negocio (cadena cliente→artista→logística, transiciones de estado, regla de agenda).
- `repositories/` — acceso a datos, sin decisiones.
- `models/` — entidades ORM y enums; `schemas/` — DTOs Pydantic; `core/` — configuración, base de datos y errores de negocio.

Los errores de negocio responden siempre con la forma `{ "error": "CODIGO", "mensaje": "texto" }`.

En la app: las pantallas (`src/app/`) solo componen; la lógica va en hooks, las llamadas HTTP en `src/services/api.ts` y los tokens de diseño (paleta Sunset) en `src/theme/`.
