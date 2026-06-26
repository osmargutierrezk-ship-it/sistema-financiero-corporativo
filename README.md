# Sistema Financiero Corporativo

Centro de aprobaciones financieras con backend Node.js + TypeScript + Express, PostgreSQL/Prisma y frontend React + Vite.

## Alcance implementado
- Autenticación JWT en cookie httpOnly con expiración configurable de 7 días.
- CSRF por doble envío de token para mutaciones internas.
- Roles: admin, autorizador_central, autorizador y contador.
- Endpoints externos protegidos con `x-api-key` para saldos, solicitudes y tipo de cambio.
- Aprobación/rechazo con historial, auditoría y notificación externa firmada con HMAC SHA-256.
- Dashboard KPIs, gráficos, reportes PDF básico e integración IA vía `PA_API_COPILOT`.
- render.yaml para backend, frontend estático y PostgreSQL en Render.

## Instalación local
```bash
npm run install:all
cd backend
cp .env.example .env
# Ajustar DATABASE_URL y secretos
npx prisma migrate dev --name init
npm run dev
```
En otra terminal:
```bash
cd frontend
npm run dev
```

## Variables de entorno
Ver `backend/.env.example` y `render.yaml`.

## Endpoints principales
- `POST /api/auth/login`
- `POST /api/saldos` con `x-api-key`
- `POST /api/solicitudes` con `x-api-key`
- `POST /api/tipocambio` con `x-api-key`
- `PUT /api/requests/:id/approve`
- `PUT /api/requests/:id/reject`
- `GET /api/integrations/notifications`

## Notas de producción
1. Reemplazar URLs de Render en `render.yaml` por los nombres definitivos del servicio.
2. Crear usuario administrador inicial con script seed o directamente en PostgreSQL.
3. Completar pruebas Jest/Supertest y colección Postman según los flujos finales.
4. Subir manualmente `logo.svg`, `logo-d.svg` y `favicon.ico` en `frontend/public`.
