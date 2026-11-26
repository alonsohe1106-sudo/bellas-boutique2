BELLAS BOUTIQUE — PRIMER BACKEND

No se modifica el frontend actual. La carpeta backend se agrega al lado de la carpeta frontend.

REQUISITOS:
1. Node.js LTS
2. PostgreSQL instalado (o Docker con PostgreSQL)

PASOS:
1. Instalar PostgreSQL y crear una base de datos llamada bellas_boutique.
2. Abrir VS Code en la carpeta backend.
3. Terminal: npm install
4. Copiar .env.example y nombrarlo .env
5. En .env poner contraseña real de PostgreSQL.
6. Ejecutar: npx prisma generate
7. Ejecutar: npx prisma migrate dev --name initial
8. Ejecutar: npm run dev
9. Abrir http://localhost:4000/api/health

Frontend: sigue ejecutándose por separado con npm run dev en su carpeta.
