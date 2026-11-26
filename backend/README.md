# Bellas Boutique API (fase inicial)

Backend Node.js + Express + Prisma + PostgreSQL.

## 1. Preparar PostgreSQL

Crear una base de datos llamada `bellas_boutique` y tener usuario/contraseña local.

## 2. Instalar dependencias

En la terminal, dentro de `backend`:

```bash
npm install
```

Copiar `.env.example` como `.env` y reemplazar `YOUR_PASSWORD` en `DATABASE_URL`.

## 3. Crear las tablas

```bash
npx prisma generate
npx prisma migrate dev --name initial
```

## 4. Iniciar API

```bash
npm run dev
```

API local: `http://localhost:4000`

## Rutas iniciales

- `GET /api/health` — estado API y DB
- `GET /api/products` — catálogo activo
- `GET /api/products?category=Blusas` — filtrar categoría
- `GET /api/products/:slug` — detalle de producto
- `POST /api/newsletter/subscribe` — registrar correo (JSON: `{ "email": "persona@example.com" }`)

Esta es una base inicial. En siguientes fases agregaremos seed de catálogo, autenticación, carrito persistente, creación de pedidos, validación de stock, panel admin y correo de confirmación.
