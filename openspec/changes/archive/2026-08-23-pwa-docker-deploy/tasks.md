## 1. Dependencias web

- [x] 1.1 Verificar que `react-dom` y `react-native-web` están en `package.json` como dependencias de producción (confirmar con `cat package.json | grep -E "react-dom|react-native-web"`)

## 2. Configuración PWA

- [x] 2.1 Agregar campos PWA en la sección `web` de `app.json`: `output: "static"`, `themeColor`, `backgroundColor`, y `short_name`; verificar que `npx expo export -p web` termina sin errores y genera `dist/index.html`

## 3. Archivos Docker

- [x] 3.1 Crear `nginx.conf` con configuración SPA (`try_files $uri $uri/ /index.html`) y verificar que el archivo existe en la raíz del proyecto
- [x] 3.2 Crear `.dockerignore` excluyendo `node_modules/`, `dist/`, y `.expo/`; verificar que el archivo existe
- [x] 3.3 Crear `Dockerfile` multi-stage (stage 1: `node:18-alpine` para build con `expo export -p web`; stage 2: `nginx:alpine` copiando `dist/` y `nginx.conf`); verificar que el archivo existe

## 4. Validación local

- [x] 4.1 Ejecutar `docker build -t nanny-app-web .` y verificar que termina sin errores y la imagen queda en el registry local
- [x] 4.2 Ejecutar `docker run -p 8080:80 nanny-app-web` y verificar que la app responde en `http://localhost:8080` (HTTP 200) y que la ruta `/Main/Chats` también devuelve 200 (SPA routing)
