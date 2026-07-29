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

- [x] `git init` + `.gitignore` (Python, Node, Expo, SQLite)
- [x] Carpetas `backend/` y `app/`
- [x] `backend/requirements.txt`: fastapi, uvicorn, sqlalchemy, pydantic
- [x] App Expo: `npx create-expo-app app -t` (TypeScript + Expo Router)
- [x] `docker-compose.yml` + `backend/Dockerfile`

**Listo cuando**: `docker compose up backend` responde en `http://localhost:8000/docs`.

## Fase 1 — Backend completo (~3 h)

- [x] `core/`: config (env vars), database, manejador de errores de negocio
- [x] `models/`: enums + 5 tablas
- [x] `schemas/`: DTOs de entrada/salida por recurso
- [x] `repositories/`: usuarios, eventos, solicitudes (solo consultas)
- [x] `services/`: auth, búsqueda, solicitudes (reglas 1–8)
- [x] `routers/`:
  - `POST /auth/registro` · `POST /auth/login`
  - `GET /artistas?genero=&ciudad=&tipo=&q=` · `GET /logistica?tipo_servicio=&ciudad=&q=`
  - `GET /perfiles/{usuario_id}`
  - `POST /eventos` · `GET /eventos?cliente_id=`
  - `POST /solicitudes` · `GET /solicitudes?usuario_id=` · `PATCH /solicitudes/{id}`
- [x] `seed.py`: los 6 perfiles del documento (Daniel, Valeria, Andrés, Carolina, Juan Pablo, Marcela) + evento "Boda de Juan Pablo" con cadena de solicitudes (cliente→artista ACEPTADA, artista→sonidista PENDIENTE)
- [x] Probar en Swagger: login, búsqueda con filtros, crear solicitud, regla de agenda (debe dar 409)

**Listo cuando**: todo el flujo del storyboard de Daniel se puede ejecutar desde `/docs`.

## Fase 2 — Base de la app (~1.5 h)

- [x] `src/theme/`: tokens de la paleta Sunset + espaciados + tipografía
- [x] `src/services/api.ts`: cliente fetch que deduce la dirección del backend y maneja el formato de error
- [x] `src/context/sesion.tsx`: usuario en AsyncStorage, `useSesion()`
- [x] Grupos de rutas `(auth)` / `(main)` con redirección según sesión
- [x] Componentes base: `Boton`, `CampoTexto`, `Tarjeta`, `Chip`

**Listo cuando**: la app abre en Expo Go con la pantalla de bienvenida tematizada.

## Fase 3 — Autenticación (~1.5 h)

- [x] Bienvenida: logo + "Iniciar sesión" / "Registrarse"
- [x] Registro: datos básicos + selector visual de rol (3 tarjetas); si artista/logística, campos del perfil
- [x] Login contra el backend, guardado de sesión, redirección al home por rol

**Listo cuando**: puedo registrarme como cada rol y entrar al home correspondiente.

## Fase 4 — Búsqueda y detalle (~2 h)

- [x] Home por rol: cliente ve búsqueda de artistas; artista ve búsqueda de logística + sus solicitudes; logística ve sus solicitudes recibidas
- [x] Pantalla de búsqueda: barra de texto + chips de filtro + lista de tarjetas (foto, nombre, género/servicio, tarifa, ciudad)
- [x] Detalle de perfil: información completa + botón "Solicitar" (abre formulario simple de solicitud)
- [x] Estados vacíos y de carga con la paleta

**Listo cuando**: el flujo Juan Pablo (buscar → comparar → ver perfil → solicitar) funciona de punta a punta contra el backend.

## Fase 5 — Despliegue público (fuera de alcance)

Se descartó: la demo se hace en vivo con el código QR de Expo Go, con todos
los celulares en la misma red (o en un punto de acceso compartido). El
despliegue solo haría falta para probar la app desde otra red sin el equipo
de desarrollo presente.

- [ ] Build web: `app/Dockerfile` multi-stage (expo export → nginx), servicio `web` en compose
- [ ] Deploy del backend en Render con el Dockerfile
- [ ] Probar la app en Expo Go apuntando a la URL de Render
- [x] Pulido final: íconos, splash, revisión visual contra el prototipo del documento

**Listo cuando**: la demo corre desde cualquier celular con la URL pública, y hay plan B en navegador.

---

## Trabajo adicional al plan

Después de la Fase 4 se agregaron, a partir de la revisión del documento de la
entrega y de pruebas de uso:

- [x] **Calificaciones**: reseñas sobre trabajos completados, con promedio en los
  perfiles y en los resultados de búsqueda. Es el punto de contacto que aparece
  en los seis mapas de experiencia del documento.
- [x] **Ciclo completo de la solicitud**: marcar como realizada y cancelar, no
  solo aceptar o rechazar.
- [x] **Varios servicios por proveedor**: Carolina ofrece equipos y transporte,
  como dice su perfil en el documento.
- [x] **Pantalla de perfil propio** y menú de opciones con cierre de sesión.
- [x] **Selector de fecha nativo** en lugar de escribir la fecha a mano.
- [x] **Revisión de experiencia**: manejo del teclado en Android, áreas táctiles
  de 44 px, textos sin jerga y agrupación del inicio por estado de la solicitud.
