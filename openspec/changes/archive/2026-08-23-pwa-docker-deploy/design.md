## Context

Ver `proposal.md - Why`. Stack actual: Expo SDK 54 + React Native + Metro bundler. La app no tiene backend; todo el estado es in-memory en React Context. El servidor de pruebas es Linux con Docker (sin SSL propio — el colega maneja reverse proxy + SSL externamente). Ver exploración previa: el build web funciona, la UI renderiza sin errores, el único problema encontrado fue SPA routing (resuelto con `try_files`).

## Goals / Non-Goals

**Goals:**
- Imagen Docker auto-contenida que sirve la app en puerto 80
- SPA routing correcto para React Navigation on web
- Web App Manifest con metadata mínima para "Add to Home Screen"
- Build reproducible (multi-stage, sin estado local)

**Non-Goals:**
- SSL/HTTPS (responsabilidad del reverse proxy del colega)
- Service worker / modo offline
- Docker Compose / orquestación
- Backend o persistencia de datos

## Decisions

### Multi-stage Dockerfile (node:18-alpine → nginx:alpine)

Build en node, serve en nginx. La imagen final no incluye node_modules ni herramientas de build — solo los archivos estáticos generados. Imagen final estimada: ~25-40 MB.

Alternativa descartada: imagen única con node + serve. Más pesada (~200 MB) sin beneficio para un servidor HTTP estático.

### nginx como servidor de archivos estáticos

Nginx:alpine es el estándar para servir SPAs en Docker. Liviano, confiable, SPA routing con `try_files` en una línea.

Alternativa descartada: `serve` (npm). Requiere Node en runtime, agrega peso innecesario.

### Web App Manifest via app.json

Expo genera automáticamente el `manifest.json` a partir de los campos de la sección `web` en `app.json`. Se configura `short_name`, `backgroundColor`, y `themeColor`. No requiere código adicional.

Sin service worker: el metro bundler de Expo SDK 54 no genera service workers automáticamente (lo hacía webpack, deprecado en SDK 50). Para una demo, "installable" sin offline es suficiente.

## Risks / Trade-offs

- **State reset on refresh**: La navegación genera URLs reales (`/Main/Chats`). Si el usuario refresca, el auth state (in-memory) se pierde y vuelve al RoleSelect. Es comportamiento esperado en un prototipo sin backend. → Mitigación: ninguna requerida para la demo.
- **Bundle size**: El JS bundle pesa ~1.3 MB sin minificación adicional. Aceptable para una demo interna. → Mitigación: no requerida ahora.
- **iOS PWA limitations**: En Safari/iOS el prompt de instalación no es automático (Share → Add to Home Screen). Es una limitación del sistema operativo, no de la implementación.

## Migration Plan

1. Verificar que `react-dom` y `react-native-web` estén en `package.json` (ya instalados en la exploración).
2. Ajustar `app.json` con campos PWA.
3. Crear `Dockerfile`, `nginx.conf`, `.dockerignore`.
4. Build local: `docker build -t nanny-app-web .`
5. Prueba local: `docker run -p 8080:80 nanny-app-web`
6. Informar al colega el puerto del container para que lo publique.
