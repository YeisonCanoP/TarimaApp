# Tarima — Plan de construcción del MVP

Plataforma que conecta artistas, actores logísticos y clientes de eventos musicales (Medellín).
Demo funcional para la Academia de Música SoloRock.

## Decisiones de diseño (cerradas)

| Tema | Decisión |
|---|---|
| App móvil | React Native + **Expo** (TypeScript, Expo Router) |
| Backend | **Python + FastAPI** + SQLAlchemy + SQLite |
| Seguridad | Sin JWT: login devuelve el usuario, la app lo guarda en AsyncStorage |
| Arquitectura backend | Capas estrictas: `routers → services → repositories → models` |
| Docker | Backend en contenedor; app móvil se desarrolla fuera (Expo Go); build web opcional en nginx |
| Despliegue demo | Backend en Render (mismo Dockerfile), seed recrea datos al arrancar |
| Idioma | Dominio en español (rol, solicitud, evento); técnico en inglés (services, hooks) |

## Paleta "Sunset"

| Token | Hex | Uso |
|---|---|---|
| `primario` | `#EA6113` | Botones principales, acciones |
| `primarioClaro` | `#F88F22` | Estados hover/press, gradientes |
| `acento` | `#FBB931` | Destacados, íconos activos, calificaciones |
| `crema` | `#FFE3B3` | Texto destacado sobre fondo oscuro, chips |
| `fondo` | `#1E1610` | Fondo principal (café oscuro cálido) |
| `superficie` | `#2B2119` | Tarjetas, inputs, modales |
| `borde` | `#3E3226` | Bordes sutiles de tarjetas e inputs |
| `texto` | `#FFF8EC` | Texto principal |
| `textoSuave` | `#C9B9A6` | Texto secundario, placeholders |
| `exito` / `error` | `#7FB069` / `#E4572E` | Estados de solicitudes |

Todos definidos una sola vez en `app/src/theme/`. Ninguna pantalla escribe colores a mano.

## Modelo de datos

- **Usuario** (id, email, password, nombre, rol, ciudad, foto_url) — rol: `CLIENTE | ARTISTA | LOGISTICA`
- **PerfilArtista** (usuario_id, tipo `SOLISTA|BANDA`, generos, descripcion, tarifa_base, video_url)
- **PerfilLogistica** (usuario_id, tipo_servicio `SONIDO|TRANSPORTE|EQUIPOS`, descripcion, tarifa_base)
- **Evento** (id, cliente_id, nombre, fecha, lugar, tipo `PRIVADO|PUBLICO`) — ancla de la operación
- **Solicitud** (id, evento_id, emisor_id, receptor_id, estado, monto, mensaje)
  - Estados: `PENDIENTE → ACEPTADA | RECHAZADA`; `ACEPTADA → COMPLETADA | CANCELADA`

## Reglas de negocio (viven en `backend/services/`)

1. Un usuario tiene exactamente un rol, elegido al registrarse.
2. Cliente: crea eventos, busca y solicita artistas.
3. Artista: busca logística; solo solicita logística para eventos con solicitud propia ACEPTADA.
4. Logística: solo recibe y responde solicitudes.
5. Solo el receptor acepta/rechaza; cualquiera de las partes puede cancelar.
6. Receptor debe tener el rol correcto; nadie se solicita a sí mismo.
7. **Regla de agenda**: no se puede aceptar una solicitud si ya hay otra ACEPTADA en la misma fecha (→ error 409 `AGENDA_OCUPADA`).
8. El monto queda fijado al aceptar la solicitud.
9. Errores de API uniformes: `{ "error": "CODIGO", "mensaje": "texto para el usuario" }`.

---

## Fase 0 — Estructura (30 min)

- [ ] `git init` + `.gitignore` (Python, Node, Expo, SQLite)
- [ ] Carpetas `backend/` y `app/`
- [ ] `backend/requirements.txt`: fastapi, uvicorn, sqlalchemy, pydantic
- [ ] App Expo: `npx create-expo-app app -t` (TypeScript + Expo Router)
- [ ] `docker-compose.yml` + `backend/Dockerfile`

**Listo cuando**: `docker compose up backend` responde en `http://localhost:8000/docs`.

## Fase 1 — Backend completo (~3 h)

- [ ] `core/`: config (env vars), database, manejador de errores de negocio
- [ ] `models/`: enums + 5 tablas
- [ ] `schemas/`: DTOs de entrada/salida por recurso
- [ ] `repositories/`: usuarios, eventos, solicitudes (solo consultas)
- [ ] `services/`: auth, búsqueda, solicitudes (reglas 1–8)
- [ ] `routers/`:
  - `POST /auth/registro` · `POST /auth/login`
  - `GET /artistas?genero=&ciudad=&tipo=&q=` · `GET /logistica?tipo_servicio=&ciudad=&q=`
  - `GET /perfiles/{usuario_id}`
  - `POST /eventos` · `GET /eventos?cliente_id=`
  - `POST /solicitudes` · `GET /solicitudes?usuario_id=` · `PATCH /solicitudes/{id}`
- [ ] `seed.py`: los 6 perfiles del documento (Daniel, Valeria, Andrés, Carolina, Juan Pablo, Marcela) + evento "Boda de Juan Pablo" con cadena de solicitudes (cliente→artista ACEPTADA, artista→sonidista PENDIENTE)
- [ ] Probar en Swagger: login, búsqueda con filtros, crear solicitud, regla de agenda (debe dar 409)

**Listo cuando**: todo el flujo del storyboard de Daniel se puede ejecutar desde `/docs`.

## Fase 2 — Base de la app (~1.5 h)

- [ ] `src/theme/`: tokens de la paleta Sunset + espaciados + tipografía
- [ ] `src/services/api.ts`: cliente fetch con `EXPO_PUBLIC_API_URL` y manejo del formato de error
- [ ] `src/context/sesion.tsx`: usuario en AsyncStorage, `useSesion()`
- [ ] Grupos de rutas `(auth)` / `(main)` con redirección según sesión
- [ ] Componentes base: `Boton`, `CampoTexto`, `Tarjeta`, `Chip`

**Listo cuando**: la app abre en Expo Go con la pantalla de bienvenida tematizada.

## Fase 3 — Autenticación (~1.5 h)

- [ ] Bienvenida: logo + "Iniciar sesión" / "Registrarse"
- [ ] Registro: datos básicos + selector visual de rol (3 tarjetas); si artista/logística, campos del perfil
- [ ] Login contra el backend, guardado de sesión, redirección al home por rol

**Listo cuando**: puedo registrarme como cada rol y entrar al home correspondiente.

## Fase 4 — Búsqueda y detalle (~2 h)

- [ ] Home por rol: cliente ve búsqueda de artistas; artista ve búsqueda de logística + sus solicitudes; logística ve sus solicitudes recibidas
- [ ] Pantalla de búsqueda: barra de texto + chips de filtro + lista de tarjetas (foto, nombre, género/servicio, tarifa, ciudad)
- [ ] Detalle de perfil: información completa + botón "Solicitar" (abre formulario simple de solicitud)
- [ ] Estados vacíos y de carga con la paleta

**Listo cuando**: el flujo Juan Pablo (buscar → comparar → ver perfil → solicitar) funciona de punta a punta contra el backend.

## Fase 5 — Demo y despliegue (~1.5 h)

- [ ] Build web: `app/Dockerfile` multi-stage (expo export → nginx), servicio `web` en compose
- [ ] Deploy del backend en Render con el Dockerfile
- [ ] Probar la app en Expo Go apuntando a la URL de Render
- [ ] Pulido final: íconos, splash, revisión visual contra el prototipo del documento

**Listo cuando**: la demo corre desde cualquier celular con la URL pública, y hay plan B en navegador.
