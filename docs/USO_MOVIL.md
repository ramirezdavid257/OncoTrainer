# Guía de Instalación y Uso Móvil (PWA) · OncoTrainer

OncoTrainer está diseñada bajo la arquitectura **Mobile First** como una Aplicación Web Progresiva (**PWA**). No requiere descarga obligatoria desde tiendas comerciales (Google Play Store o Apple App Store) y puede instalarse directamente en el teléfono o tableta con un solo toque desde el navegador.

---

## 1. Instalación en Android (Google Chrome)

1. Abre **Google Chrome** en tu dispositivo Android.
2. Ingresa a la URL oficial de OncoTrainer: `https://oncotrainer.vercel.app`.
3. Chrome detectará automáticamente el manifiesto de la aplicación y mostrará una barra inferior con el mensaje:
   **«Agregar OncoTrainer a la pantalla principal»**.
4. Si la barra no aparece de inmediato:
   - Toca el menú de tres puntos verticales (**⋮**) en la esquina superior derecha del navegador.
   - Selecciona **«Instalar aplicación»** o **«Agregar a la pantalla principal»**.
5. Confirma presionando **«Instalar»**.
6. El ícono de OncoTrainer aparecerá en tu cajón de aplicaciones y en la pantalla de inicio, abriéndose en modo independiente (*standalone*), a pantalla completa, sin la barra de direcciones de Chrome.

---

## 2. Instalación en iOS / iPadOS (Safari)

Apple requiere el uso de Safari para instalar Progressive Web Apps en el sistema operativo iOS:

1. Abre **Safari** en tu iPhone o iPad.
2. Navega a la URL oficial de OncoTrainer: `https://oncotrainer.vercel.app`.
3. Toca el botón **Compartir** (el ícono del cuadrado con la flecha hacia arriba en la barra inferior de navegación).
4. Desplázate hacia abajo en el menú de opciones y selecciona **«Agregar a pantalla de inicio»** (*Add to Home Screen*).
5. Confirma el nombre **«OncoTrainer»** y presiona **«Agregar»** en la esquina superior derecha.
6. El ícono clínico de OncoTrainer quedará fijado en tu pantalla de inicio. Al abrirlo, se ejecutará sin los marcos de Safari, brindando una experiencia nativa fluida y optimizada a 390 px de ancho.

---

## 3. Características y Ventajas del Formato PWA

- **Arranque Inmediato:** Carga ultra-rápida y almacenamiento en caché de fuentes tipográficas (`Inter`, `JetBrains Mono`, `IBM Plex Sans`) y tokens de diseño.
- **Actualizaciones Transparentes:** Cada vez que el coordinador publica nuevo contenido revisado o algoritmos actualizados, el *Service Worker* detecta la nueva versión en segundo plano y actualiza la aplicación sin interrumpir tu sesión clínica.
- **Sin Consumo Excesivo de Almacenamiento:** Ocupa menos de 2 MB de memoria en el dispositivo.
- **Seguridad Médica:** Toda la comunicación viaja cifrada bajo HTTPS con autenticación segura OAuth 2.0 y políticas RLS estrictas en la base de datos de Supabase.
