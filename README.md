# Finance Dashboard (SQLite, Prisma, Express, React)

Complete full-stack finance dashboard demonstrating clean backend architecture, RBAC, Prisma aggregation, and animated SaaS-style frontend.

## Stack
- Backend: Node.js, Express, Prisma ORM, SQLite, JWT, express-validator, bcrypt, morgan, cors
- Frontend: React (Vite), TailwindCSS + DaisyUI, Framer Motion, Zustand, Axios, React Router, Recharts, Lucide Icons

## Quick Start
### 1) Backend
```bash
cd backend
cp .env.example .env        # adjust secrets if desired
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed         # loads demo users + sample records
npm run dev                 # http://localhost:4000
```

### 2) Frontend
```bash
cd frontend
cp .env.example .env        # point to backend URL if different
npm install
npm run dev                 # http://localhost:5173
```

## API Surface
- Docs: `GET /docs` (Swagger UI)
- Auth: `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- Dashboard: `GET /dashboard/summary`
- Users (admin): `GET /users`, `PATCH /users/:id/role`, `PATCH /users/:id/status`
- Records:
  - Admin: `POST /records`, `PUT /records/:id`, `DELETE /records/:id`
  - Admin & Analyst: `GET /records` with filters `page,limit,type,category,startDate,endDate,search,sort`

`GET /records` response:
```json
{
  "data": [...],
  "pagination": { "page": 1, "limit": 10, "total": 25, "pages": 3 },
  "summary": { "filteredIncome": 0, "filteredExpense": 0, "count": 0 }
}
```

## Roles
- Viewer: dashboard summary only
- Analyst: dashboard + list records
- Admin: full CRUD on records and users

### Rate limiting
Global limit 100 requests / 15 minutes per IP via express-rate-limit.

## Sample Credentials
- Admin: `admin@demo.com / Password123!`
- Analyst: `analyst@demo.com / Password123!`
- Viewer: `viewer@demo.com / Password123!`

## Assumptions
- SQLite file is local (`DATABASE_URL=file:./dev.db`); suitable for assessment/demo.
- Simple email/password auth; no refresh tokens for brevity.
- No file uploads; all currency in USD.

## Frontend Highlights
- Collapsible glassmorphism sidebar with role-based links.
- Animated cards/charts (Framer Motion + Recharts).
- Records console with advanced filters, pagination, modals, confirmation.
- Toast-ready structure via DaisyUI; Axios interceptor keeps auth consistent.

## Tests
Minimal Jest + Supertest in `backend/tests`; run with:
```bash
cd backend
npm test
```

## Project Structure
```
backend/
  src/{routes,controllers,services,middleware,prisma,utils}
  prisma/schema.prisma
frontend/
  src/{api,components,layouts,pages,store,routes,utils}
```
