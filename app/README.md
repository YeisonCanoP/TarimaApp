# App móvil de Tarima

Aplicación en React Native (Expo + TypeScript) para conectar artistas, proveedores
de servicios y clientes de eventos de música en vivo. Está pensada para celular:
la vista web existe solo como respaldo para demostraciones.

Documentación general del proyecto en el [README de la raíz](../README.md).

## Ejecutar

```bash
npm install
npx expo start
```

Escanea el código QR con **Expo Go** desde el celular. El computador y el celular
deben estar en la misma red Wi-Fi. Si la red bloquea la comunicación entre
dispositivos (frecuente en redes de universidades), usa el punto de acceso del
celular o `npx expo start --tunnel`.

El backend debe estar corriendo en el mismo computador, en el puerto 8000. **No
hay que configurar direcciones**: la app deduce dónde está el backend a partir
del servidor de Expo, así que al cambiar de red sigue funcionando. Solo se define
`EXPO_PUBLIC_API_URL` en `.env` si el backend está en otra parte (ver
`.env.example`).

Para abrirla en el navegador: `npm run web`.

## Organización

```
src/
├── app/              Rutas (Expo Router). Solo componen la pantalla.
│   ├── (auth)/       Bienvenida, inicio de sesión y registro
│   └── (main)/       Inicio, búsqueda, perfiles, solicitudes y calificaciones
├── components/       Interfaz reutilizable (Boton, CampoTexto, Tarjeta…)
├── hooks/            Lógica de cada pantalla (useAuth, useBusqueda…)
├── services/api.ts   Única puerta hacia el backend
├── context/          Sesión del usuario, guardada en el dispositivo
├── theme/            Colores, tipografía y espaciados de la paleta Sunset
├── types/            Tipos espejo de los esquemas del backend
└── utils/            Formato de moneda y fechas
```

Las pantallas no llaman al backend ni contienen reglas: usan hooks, y los hooks
usan `services/api.ts`. Los colores y tamaños salen siempre de `theme/`.

## Comprobar antes de entregar

```bash
npx tsc --noEmit
```
