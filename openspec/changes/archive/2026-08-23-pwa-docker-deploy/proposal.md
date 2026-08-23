## Why

El prototipo solo corre localmente y requiere ngrok para mostrarlo. Se necesita una versión siempre disponible en un servidor de pruebas para demos a leads potenciales, accesible como PWA instalable sin depender de la máquina local del desarrollador.

## What Changes

- Se agregan `react-dom` y `react-native-web` como dependencias de producción (requeridas por Expo web).
- Se configura `app.json` con metadata PWA (short_name, colores de tema) para habilitar "Add to Home Screen".
- Se genera el build web estático con `expo export -p web` durante el build de Docker.
- Se agrega un `Dockerfile` multi-stage (node:18-alpine para build, nginx:alpine para serve).
- Se agrega `nginx.conf` con SPA routing (`try_files`) para manejar rutas de React Navigation en web.
- Se agrega `.dockerignore` para excluir node_modules y dist del contexto de build.

## Capabilities

### New Capabilities

- `web-pwa-deployment`: La app puede ser construida como sitio web estático servido desde un contenedor Docker nginx, accesible via browser e instalable como PWA.

### Modified Capabilities

_(ninguna — no hay cambios en comportamiento de la app)_

## Impact

- `package.json` / `package-lock.json`: nuevas dependencias `react-dom`, `react-native-web`.
- `app.json`: campos adicionales en la sección `web`.
- Nuevos archivos: `Dockerfile`, `nginx.conf`, `.dockerignore`.
- Sin cambios en código de la aplicación.
