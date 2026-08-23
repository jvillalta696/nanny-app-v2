## Purpose

Permite desplegar la app como sitio web estático servido desde un contenedor Docker, accesible desde cualquier browser e instalable como PWA en dispositivos móviles y desktop.

## ADDED Requirements

### Requirement: Web static build

La app SHALL poder ser compilada como sitio web estático mediante `expo export -p web`, generando un directorio `dist/` con HTML, JS y assets listos para ser servidos por un servidor HTTP estático.

#### Scenario: Build exitoso

- **WHEN** se ejecuta `npx expo export -p web` en el proyecto
- **THEN** se genera el directorio `dist/` con `index.html` y los bundles JS sin errores

### Requirement: SPA routing

El servidor HTTP SHALL redirigir cualquier ruta no encontrada al `index.html` raíz, para que React Navigation pueda manejar las rutas del lado del cliente.

#### Scenario: Ruta directa a pantalla interna

- **WHEN** el browser navega directamente a una ruta como `/Main/Chats`
- **THEN** el servidor responde con `index.html` (HTTP 200) y la app maneja la ruta internamente

### Requirement: Contenedor Docker

La app SHALL poder ser empaquetada en una imagen Docker auto-contenida (sin dependencias externas al momento de runtime) que sirva el build web en el puerto 80.

#### Scenario: Imagen construida y ejecutada

- **WHEN** se ejecuta `docker build` y luego `docker run -p <host-port>:80`
- **THEN** la app es accesible en el browser en el puerto indicado sin configuración adicional

### Requirement: PWA instalable

La app web SHALL incluir metadata PWA (Web App Manifest) que permita a los browsers ofrecer la opción de instalarla en el dispositivo ("Add to Home Screen").

#### Scenario: Instalación en Chrome/Android

- **WHEN** el usuario abre la URL en Chrome con HTTPS
- **THEN** el browser muestra la opción "Add to Home Screen" o "Install App"

#### Scenario: Instalación en Safari/iOS

- **WHEN** el usuario abre la URL en Safari en iOS
- **THEN** el usuario puede instalar la app via Share → "Add to Home Screen"
