# EduManage – Full-Stack Student Management System

## Technology stack
- Next.js (React framework and application routes)
- Node.js (runtime for Next.js server and API routes)
- TypeScript
- Tailwind CSS 4
- PostgreSQL
- Prisma ORM

## Features
- Dashboard overview
- Student CRUD: create, list, edit, delete and search
- Attendance: date-based present/absent records
- Examinations: create and delete exam records
- Fees: create/update fee records and calculate balances
- Responsive dashboard UI

## Requirements
- Node.js 20.9 or later
- PostgreSQL installed and running
- VS Code

## Setup in VS Code (Windows)
1. Extract the project ZIP and open the `EduManage_FullStack` folder in VS Code.
2. Open Terminal > New Terminal.
3. Install packages:
   ```bash
   npm install
   ```
4. Create a PostgreSQL database named `edumanage` using pgAdmin or psql.
5. Copy `.env.example` to `.env` and replace `YOUR_PASSWORD` with your PostgreSQL password:
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/edumanage?schema=public"
   ```
6. Create database tables and generate Prisma Client:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```
7. Start the development server:
   ```bash
   npm run dev
   ```
8. Open http://localhost:3000

## Important
This is a functional academic starter project, not a production-hardened school information system. Authentication/authorization, role-specific access, input hardening, audit logs, backups and deployment configuration still need to be added before real institutional use. Do not use real student personal data for a public demo.

## API routes
- GET/POST `/api/students`
- PUT/DELETE `/api/students/:id`
- GET/POST `/api/attendance`
- GET/POST `/api/exams`
- DELETE `/api/exams/:id`
- GET/POST `/api/fees`
