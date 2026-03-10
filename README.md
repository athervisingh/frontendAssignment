# 🎓 Students Table — Full Stack Assignment

A professional, fully-featured **Students Management App** built with **React + Vite**.
All CRUD operations work entirely in-memory (frontend only). Excel export included.

---

## 📁 Project Structure

```
students-table/
├── public/
├── src/
│   ├── components/
│   │   ├── StudentsTable.jsx       ← Main table (search, sort, paginate, actions)
│   │   ├── StudentsTable.module.css
│   │   ├── StudentModal.jsx        ← Add / Edit modal with form validation
│   │   ├── StudentModal.module.css
│   │   ├── DeleteDialog.jsx        ← Delete confirmation dialog
│   │   ├── DeleteDialog.module.css
│   │   ├── FormField.jsx           ← Reusable labeled input component
│   │   ├── FormField.module.css
│   │   ├── SkeletonRows.jsx        ← Shimmer skeleton loading rows
│   │   └── SkeletonRows.module.css
│   ├── context/
│   │   └── StudentsContext.jsx     ← Global state via Context + useReducer
│   ├── data/
│   │   └── initialStudents.js      ← Seed data (6 sample students)
│   ├── hooks/
│   │   └── useForm.js              ← Custom form state + validation hook
│   ├── utils/
│   │   ├── helpers.js              ← generateId, formatDate, validateStudentForm, filterStudents
│   │   └── exportExcel.js          ← Excel export using SheetJS
│   ├── App.jsx                     ← Root component, wires modals + context
│   ├── App.module.css
│   ├── index.css                   ← Global styles + CSS variables
│   └── main.jsx                    ← Vite entry point
├── index.html
├── vite.config.js
├── vercel.json                     ← Vercel deployment config
├── netlify.toml                    ← Netlify deployment config
└── package.json
```

---

## ✅ Features

| Feature | Status |
|---|---|
| Student list with Name, Email, Age, Actions | ✅ |
| Add Student (modal + validation) | ✅ |
| Edit Student (pre-filled, same validations) | ✅ |
| Delete with confirmation dialog | ✅ |
| Form validation (required + email format + age range) | ✅ |
| Simulated loading states (skeleton rows + spinner) | ✅ |
| Excel download (filtered or full data) | ✅ |
| Search by name or email | ✅ |
| Sort by any column | ✅ |
| Pagination (8 per page) | ✅ |
| Toast notifications | ✅ |
| Fully responsive | ✅ |

---

## 🚀 Local Setup

### Prerequisites
- Node.js v18+ — download from https://nodejs.org
- npm (comes with Node.js)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/students-table.git
cd students-table

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 📦 Build for Production

```bash
npm run build
# Output is in the /dist folder
```

---

---

## 🏠 Push to GitHub

```bash
# Initialize git (if not done)
git init
git add .
git commit -m "feat: initial students table app"

# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/students-table.git
git branch -M main
git push -u origin main
```

---

## 🎁 Bonus: NestJS + PostgreSQL Backend

> Optional extra credit — implement a REST API for CRUD operations.

### Tech Stack
- **NestJS** — Node.js framework
- **TypeORM** — ORM for database operations
- **PostgreSQL** — Database

### Backend Setup

```bash
# Install NestJS CLI globally
npm install -g @nestjs/cli

# Create new project
nest new students-api
cd students-api

# Install required packages
npm install @nestjs/typeorm typeorm pg class-validator class-transformer @nestjs/config
```

### Folder Structure (Backend)
```
students-api/
├── src/
│   ├── students/
│   │   ├── dto/
│   │   │   ├── create-student.dto.ts
│   │   │   └── update-student.dto.ts
│   │   ├── entities/
│   │   │   └── student.entity.ts
│   │   ├── students.controller.ts
│   │   ├── students.service.ts
│   │   └── students.module.ts
│   ├── app.module.ts
│   └── main.ts
├── .env
└── package.json
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Create student |
| PATCH | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

### Student Entity (TypeScript)

```typescript
// src/students/entities/student.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  age: number;

  @CreateDateColumn()
  createdAt: Date;
}
```

### Create Student DTO

```typescript
// src/students/dto/create-student.dto.ts
import { IsEmail, IsInt, IsNotEmpty, IsString, Min, Max } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(5)
  @Max(100)
  age: number;
}
```

### .env file

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=students_db
PORT=3001
```

### Connect Frontend to Backend

In `src/context/StudentsContext.jsx`, replace in-memory operations with fetch calls:

```javascript
const API = 'http://localhost:3001';

const addStudent = async (data) => {
  const res = await fetch(`${API}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const student = await res.json();
  dispatch({ type: 'ADD_STUDENT', payload: student });
};
```

### Host Backend on Render.com (Free)

1. Push backend to a separate GitHub repo
2. Go to https://render.com → New Web Service
3. Connect GitHub repo
4. Environment: Node
5. Build command: `npm install && npm run build`
6. Start command: `npm run start:prod`
7. Add environment variables (database config)

### Host PostgreSQL on Supabase (Free)

1. Go to https://supabase.com → New Project
2. Copy the connection string from Settings → Database
3. Use it in your backend `.env` as `DATABASE_URL`

---

## 📋 Submission Checklist

- [ ] GitHub repo pushed
- [ ] Frontend deployed (Vercel/Netlify)
- [ ] Live URL working
- [ ] (Bonus) Backend deployed on Render
- [ ] (Bonus) PostgreSQL on Supabase

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **CSS Modules** (no UI library — pure custom CSS)
- **SheetJS (xlsx)** — Excel export
- **react-hot-toast** — Notifications
- **lucide-react** — Icons
- **Context API + useReducer** — State management
