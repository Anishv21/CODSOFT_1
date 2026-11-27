Task 1 : Student Management System 

# EduManage – Student Management System

## Project Overview
EduManage is a full-stack Student Management System designed to help educational institutions manage student records, attendance, examinations, and fee records through a single dashboard.

## Features
- Dashboard with student statistics
- Add, edit, delete and search students
- Student attendance management
- Examination records management
- Fee records and balance calculation
- Responsive user interface
- Database integration

## Technology Stack
- Next.js
- React.js
- Node.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM

## Installation & Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

```bash
npm install
```

5. Create a PostgreSQL database named `edumanage`.
6. Create a `.env` file and add your database connection:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/edumanage?schema=public"
```

7. Run database migration:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

8. Start the development server:

```bash
npm run dev
```

9. Open in browser:

http://localhost:3000

## Project Purpose
The main purpose of EduManage is to simplify educational administration by managing student information, attendance, examinations, and fees digitally.

## Future Improvements
- Login and authentication system
- Separate admin and teacher dashboards
- Student performance reports
- Online fee payment integration

## Author
Developed as an internship project.
