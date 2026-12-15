# Agentik Software SPA - Web

Sitio web corporativo de **Agentik Software SPA**, construido con **NestJS** (servidor) y una landing estática moderna en `public/`.

## Estructura

- `src/` — servidor NestJS (sirve el sitio estático + endpoint de salud)
- `public/` — landing page (HTML/CSS/JS) lista para desplegar en Cloudflare Pages

## Desarrollo local

```bash
npm install
npm run start:dev
```

Abrir: http://localhost:3000

## Build (NestJS)

```bash
npm run build
npm run start:prod
```

## Deploy en Cloudflare Pages

Este proyecto está listo para desplegarse como sitio estático en **Cloudflare Pages** (carpeta `public/`).

### Opción A: por CLI

```bash
npm install
npx wrangler login
npx wrangler pages deploy public --project-name agentik-software
```

### Opción B: desde el dashboard de Cloudflare

1. Crear un proyecto en Cloudflare Pages y conectar el repo/carpeta.
2. Configurar:
   - **Framework preset:** None
   - **Build command:** *(vacío)*
   - **Build output directory:** `public`

> Nota: el endpoint `/api/health` funciona cuando se ejecuta el servidor NestJS (local/Node). En Cloudflare Pages (estático) se sirve solo la web pública.

## Personalización rápida

- Correo de contacto: buscar `contacto@agentik.cl` en `public/index.html` y `public/main.js`.
- Colores y estilos: `public/styles.css`.
- Contenido: `public/index.html`.
