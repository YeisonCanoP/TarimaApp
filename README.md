<div align="center">
  <img src="app/assets/images/icon.png" alt="Logo de Tarima" width="120" />

  # Tarima

  **Conecta clientes, artistas y proveedores logísticos para hacer realidad eventos de música en vivo.**

  MVP académico desarrollado para la Academia de Música SoloRock.
</div>

## Descripción

Tarima es una plataforma multiplataforma para organizar la contratación de talento y servicios en eventos musicales. Un cliente puede crear un evento y contratar a un artista; una vez confirmado, el artista puede solicitar sonido, transporte o equipos para esa presentación.

El repositorio contiene:

- Una aplicación móvil y web construida con React Native, Expo y TypeScript.
- Una API REST desarrollada con FastAPI, SQLAlchemy y SQLite.
- Datos de demostración que permiten recorrer el flujo completo sin configuración adicional.

> [!IMPORTANT]
> Este proyecto es un prototipo académico. La autenticación no usa tokens y las contraseñas se almacenan sin hash. No debe desplegarse en producción sin implementar las medidas de seguridad indicadas en [Limitaciones del MVP](#limitaciones-del-mvp).

## Funcionalidades

- Registro e inicio de sesión para tres tipos de usuario.
- Sesión local persistente mediante AsyncStorage.
- Búsqueda de artistas por nombre, género, ciudad y tipo.
- Búsqueda de proveedores por nombre, ciudad y servicio.
- Perfiles con información profesional, tarifa y reputación.
- Creación de eventos privados o públicos.
- Contratación encadenada: `cliente → artista → logística`.
- Gestión de solicitudes pendientes, aceptadas, rechazadas, canceladas y completadas.
- Validación de disponibilidad para evitar compromisos aceptados en la misma fecha.
- Calificaciones de 1 a 5 estrellas entre las partes de un trabajo completado.
- Interfaz adaptable para Android, iOS y navegador.
- Documentación interactiva de la API con Swagger UI.

## Roles y flujo principal

| Rol | Acciones principales |
| --- | --- |
| **Cliente** | Crea eventos, busca artistas, envía solicitudes y gestiona sus contrataciones. |
| **Artista** | Recibe solicitudes de clientes y contrata logística para eventos en los que fue aceptado. |
| **Logística** | Publica servicios de sonido, transporte o equipos y responde solicitudes de artistas. |

```text
Cliente crea un evento
        ↓
Cliente solicita un artista
        ↓
Artista acepta la presentación
        ↓
Artista solicita servicios logísticos
        ↓
Proveedor acepta el trabajo
        ↓
Las solicitudes se completan y las partes se califican
```

## Tecnologías

| Área | Tecnologías |
| --- | --- |
| Aplicación | React 19, React Native 0.81, Expo SDK 54, Expo Router 6 |
| Lenguaje de la app | TypeScript 5.9 |
| Estado local | React Context y AsyncStorage |
| Backend | Python 3.12, FastAPI, Uvicorn |
| Persistencia | SQLAlchemy 2 y SQLite |
| Validación | Pydantic 2 |
| Contenedores | Docker y Docker Compose |

## Arquitectura

```text
Tarima/
├── app/
│   ├── src/
│   │   ├── app/          # Pantallas y rutas de Expo Router
│   │   ├── components/   # Componentes visuales reutilizables
│   │   ├── context/      # Sesión persistente
│   │   ├── hooks/        # Estado y lógica de las pantallas
│   │   ├── services/     # Cliente de la API REST
│   │   ├── theme/        # Paleta, tipografía y espaciado
│   │   ├── types/        # Contratos TypeScript
│   │   └── utils/        # Formateadores
│   └── assets/           # Iconos e imágenes
├── backend/
│   ├── core/             # Configuración, base de datos y errores
│   ├── models/           # Entidades ORM y enumeraciones
│   ├── repositories/     # Consultas y persistencia
│   ├── schemas/          # Contratos Pydantic de entrada y salida
│   ├── services/         # Reglas de negocio
│   ├── routers/          # Endpoints HTTP
│   ├── main.py           # Aplicación FastAPI
│   └── seed.py           # Datos iniciales de demostración
├── docker-compose.yml
└── PLAN.md
```

El backend mantiene dependencias en una sola dirección:

```text
routers → services → repositories → models
```

- Los **routers** traducen solicitudes y respuestas HTTP.
- Los **services** concentran autorizaciones, transiciones y reglas del dominio.
- Los **repositories** encapsulan el acceso a SQLite.
- Los **schemas** validan los datos de entrada y definen las respuestas.

En la aplicación, las pantallas componen la interfaz, los hooks administran su lógica y `app/src/services/api.ts` es la única puerta de acceso al backend.

## Requisitos

Para ejecutar todo localmente necesitas:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) y npm
- [Python 3.12](https://www.python.org/) o una versión compatible
- [Expo Go](https://expo.dev/go) en el celular, si usarás un dispositivo físico
- Docker Desktop, únicamente si prefieres ejecutar el backend con contenedores

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/YeisonCanoP/TarimaApp.git
cd TarimaApp
```

### 2. Iniciar el backend

#### Opción A: Python local

Desde la raíz del proyecto:

```bash
cd backend
python -m venv .venv
```

Activa el entorno virtual:

```powershell
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

```bash
# Linux o macOS
source .venv/bin/activate
```

Instala las dependencias e inicia la API:

```bash
python -m pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

La API estará disponible en:

- API: <http://localhost:8000>
- Swagger UI: <http://localhost:8000/docs>
- Esquema OpenAPI: <http://localhost:8000/openapi.json>

#### Opción B: Docker

Desde la raíz del proyecto:

```bash
docker compose up --build backend
```

Docker publica la API en el puerto `8000` y conserva la base de datos en el volumen `tarima-data`.

### 3. Configurar la aplicación

No hay nada que configurar. La app deduce la dirección de la API a partir del
servidor de Expo: usa la misma dirección desde la que se sirve el código QR y el
puerto `8000`. Al cambiar de red sigue funcionando sin editar archivos.

El celular y el computador deben estar conectados a la misma red.

Solo se necesita `app/.env` si la API está en otro equipo, por ejemplo desplegada
en un servidor público:

```env
EXPO_PUBLIC_API_URL=https://tarima-api.ejemplo.com
```

En ese caso, créalo a partir del ejemplo:

```powershell
# Windows PowerShell
Copy-Item app/.env.example app/.env
```

```bash
# Linux o macOS
cp app/.env.example app/.env
```

Reinicia Expo después de modificar el archivo `.env`.

### 4. Iniciar la aplicación

```bash
cd app
npm ci
npm start
```

Desde la terminal de Expo puedes escanear el código QR o abrir una plataforma. También están disponibles estos comandos:

```bash
npm run android
npm run ios
npm run web
```

Si el celular no encuentra el servidor de Expo mediante la red local:

```bash
npx expo start --tunnel
```

## Problemas frecuentes

- **PowerShell bloquea `npm.ps1` o `npx.ps1`:** ejecuta `npm.cmd` o `npx.cmd` en su lugar, por ejemplo `npm.cmd start`.
- **La app muestra `SIN_CONEXION`:** confirma que la API esté activa, que el celular y el computador estén en la misma red y que el puerto `8000` esté permitido en el firewall.
- **El celular no alcanza la API:** algunas redes (sobre todo de universidades) bloquean la comunicación entre dispositivos. Usa el punto de acceso del celular o `npx expo start --tunnel`.
- **El puerto `8000` ya está ocupado:** compruébalo en Windows con `netstat -ano | Select-String ":8000"` o inicia Uvicorn en otro puerto.
- **Expo conserva una URL anterior:** detén el servidor y reinícialo con `npx expo start --clear`.

## Cuentas de demostración

La base de datos se crea y carga automáticamente la primera vez que inicia la API. Todas las cuentas usan la contraseña `demo1234`.

| Correo | Rol | Perfil |
| --- | --- | --- |
| `juanpablo@tarima.co` | Cliente | Tiene una boda con un artista aceptado. |
| `marcela@tarima.co` | Cliente | Tiene un evento completado y calificaciones. |
| `daniel@tarima.co` | Artista | Solista de rock, acústico y pop. |
| `valeria@tarima.co` | Artista | Banda de rock e indie con historial completado. |
| `andres@tarima.co` | Logística | Servicio de sonido. |
| `carolina@tarima.co` | Logística | Equipos y transporte. |

El seed incluye dos escenarios:

- **Boda de Juan Pablo:** solicitud `cliente → artista` aceptada y solicitud `artista → sonido` pendiente.
- **Noche de rock en el bar:** solicitudes completadas con calificaciones para mostrar la reputación.

## API REST

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/` | Comprueba que la API está activa. |
| `POST` | `/auth/registro` | Registra un cliente, artista o proveedor. |
| `POST` | `/auth/login` | Valida las credenciales del usuario. |
| `GET` | `/artistas` | Busca artistas con filtros opcionales. |
| `GET` | `/logistica` | Busca proveedores logísticos. |
| `GET` | `/perfiles/{usuario_id}` | Obtiene el detalle y reputación de un perfil. |
| `POST` | `/eventos` | Crea un evento para un cliente. |
| `GET` | `/eventos?cliente_id={id}` | Lista los eventos de un cliente. |
| `POST` | `/solicitudes` | Crea una solicitud de contratación. |
| `GET` | `/solicitudes?usuario_id={id}` | Lista solicitudes enviadas y recibidas. |
| `PATCH` | `/solicitudes/{id}` | Acepta, rechaza, cancela o completa una solicitud. |
| `POST` | `/calificaciones` | Califica una solicitud completada. |
| `GET` | `/calificaciones?usuario_id={id}` | Lista las calificaciones recibidas. |

Filtros disponibles:

- `/artistas`: `genero`, `ciudad`, `tipo` (`SOLISTA` o `BANDA`) y `q`.
- `/logistica`: `tipo_servicio` (`SONIDO`, `TRANSPORTE` o `EQUIPOS`), `ciudad` y `q`.

Los errores de negocio tienen un formato uniforme:

```json
{
  "error": "AGENDA_OCUPADA",
  "mensaje": "Ya tienes un compromiso aceptado para esa fecha"
}
```

## Reglas de negocio

1. Cada usuario tiene un único rol.
2. Solo los clientes pueden crear eventos.
3. Un cliente solo puede solicitar artistas para sus propios eventos.
4. Un artista solo puede solicitar logística cuando ya fue aceptado en el evento.
5. Los proveedores logísticos reciben solicitudes, pero no las crean.
6. Solo el receptor puede aceptar o rechazar una solicitud.
7. Cualquiera de las partes puede cancelar o completar una solicitud aceptada.
8. Un usuario no puede enviarse una solicitud a sí mismo.
9. No se puede aceptar un segundo compromiso para la misma fecha.
10. Solo las partes pueden calificarse y únicamente después de completar el trabajo.

Transiciones permitidas:

```text
PENDIENTE ──→ ACEPTADA ──→ COMPLETADA
     │             └─────→ CANCELADA
     └──────→ RECHAZADA
```

## Variables de entorno

| Variable | Componente | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | App | *(se deduce del servidor de Expo)* | URL base de la API. Solo se define si está en otro equipo. |
| `TARIMA_DB_PATH` | Backend | `backend/tarima.db` | Ruta del archivo SQLite. |
| `TARIMA_CORS_ORIGINS` | Backend | `*` | Orígenes CORS separados por comas. |

## Datos y reinicio

En ejecución local, SQLite guarda los datos en `backend/tarima.db`. El seed solo se ejecuta cuando no existe ningún usuario.

Para recuperar los datos originales de demostración, detén la API y elimina la base local:

```powershell
Remove-Item backend/tarima.db
```

Si utilizas Docker, elimina también el volumen persistente:

```bash
docker compose down -v
```

> Estos comandos eliminan todos los usuarios, eventos, solicitudes y calificaciones creados localmente.

## Verificación

Comprueba los tipos de la aplicación:

```bash
cd app
npx tsc --noEmit
```

Comprueba que los módulos de Python compilan:

```bash
cd backend
python -m compileall .
```

## Limitaciones del MVP

Antes de usar Tarima en producción se debe:

- Almacenar contraseñas con un algoritmo seguro de hash.
- Implementar autenticación y autorización con tokens o sesiones de servidor.
- Derivar la identidad del usuario autenticado, en lugar de recibir `usuario_id` desde el cliente.
- Restringir CORS a los dominios permitidos.
- Migrar SQLite a una base de datos preparada para concurrencia y agregar migraciones.
- Añadir pruebas automatizadas, observabilidad, recuperación de cuenta y validación de correo.

## Documentación adicional

Consulta [`PLAN.md`](PLAN.md) para conocer las decisiones de diseño, el modelo de datos, la paleta visual y las fases definidas para el MVP.
