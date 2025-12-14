# 🍫 Sweet Shop Management System - Complete Setup Guide

## 📋 Project Overview

A full-stack Test-Driven Development (TDD) project featuring:
- **Backend**: Node.js/Express API with PostgreSQL
- **Frontend**: React SPA with modern components
- **Testing**: Jest + Supertest for backend, React Testing Library for frontend
- **Authentication**: JWT-based token authentication
- **Database**: PostgreSQL with proper schema

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js v18+ / Express 4.x / TypeScript |
| **Database** | PostgreSQL 14+ |
| **Authentication** | JWT (jsonwebtoken) |
| **Password Hashing** | bcrypt |
| **Frontend** | React 18+ / React Router v6 |
| **State Management** | React Context API |
| **HTTP Client** | Axios |
| **Testing (Backend)** | Jest / Supertest |
| **Testing (Frontend)** | React Testing Library / Jest |
| **Package Manager** | npm / yarn |

---

## 🚀 Quick Start (5 Steps)

### Step 1: Clone & Setup Backend
```bash
# Clone repo and navigate to backend
git clone <your-repo-url>
cd sweet-shop-backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run database migrations
npm run migrate

# Run tests
npm test

# Start development server
npm run dev
```

### Step 2: Setup Frontend
```bash
# In new terminal, navigate to frontend
cd sweet-shop-frontend

# Install dependencies
npm install

# Start development server
npm start
```

### Step 3: Compile & Build
```bash
# Backend
npm run build

# Frontend
npm run build
```

### Step 4: Run Full Test Suite
```bash
# Backend tests
npm test -- --coverage

# Frontend tests (in frontend directory)
npm test -- --coverage
```

### Step 5: Deploy
```bash
# Build for production
npm run build

# Deploy to Vercel/Netlify (frontend) or Heroku (backend)
```

---

## 📁 Project Structure

```
sweet-shop-management/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   └── sweetsController.ts
│   │   ├── services/
│   │   │   ├── authService.ts
│   │   │   └── sweetsService.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   └── Sweet.ts
│   │   ├── middleware/
│   │   │   ├── authMiddleware.ts
│   │   │   └── errorHandler.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   └── sweetsRoutes.ts
│   │   ├── database/
│   │   │   ├── connection.ts
│   │   │   └── migrations/
│   │   ├── __tests__/
│   │   │   ├── auth.test.ts
│   │   │   ├── sweets.test.ts
│   │   │   └── integration.test.ts
│   │   └── app.ts
│   ├── .env.example
│   ├── jest.config.js
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Auth/
    │   │   │   ├── LoginForm.tsx
    │   │   │   └── RegisterForm.tsx
    │   │   ├── Sweets/
    │   │   │   ├── SweetsList.tsx
    │   │   │   ├── SweetCard.tsx
    │   │   │   ├── SweetForm.tsx
    │   │   │   └── SweetSearch.tsx
    │   │   └── Common/
    │   │       ├── Navbar.tsx
    │   │       └── ProtectedRoute.tsx
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   ├── Login.tsx
    │   │   ├── Register.tsx
    │   │   └── Admin.tsx
    │   ├── context/
    │   │   ├── AuthContext.tsx
    │   │   └── SweetsContext.tsx
    │   ├── hooks/
    │   │   ├── useAuth.ts
    │   │   └── useSweets.ts
    │   ├── services/
    │   │   └── api.ts
    │   ├── __tests__/
    │   │   ├── Auth.test.tsx
    │   │   └── Sweets.test.tsx
    │   ├── App.tsx
    │   └── index.tsx
    └── package.json
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Sweets Table
```sql
CREATE TABLE sweets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  description TEXT,
  created_by INT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Purchases Table
```sql
CREATE TABLE purchases (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  sweet_id INT REFERENCES sweets(id),
  quantity INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  purchased_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔑 API Endpoints Reference

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Sweets Management
- `POST /api/sweets` - Create sweet (Protected)
- `GET /api/sweets` - List all sweets (Protected)
- `GET /api/sweets/search` - Search sweets (Protected)
- `GET /api/sweets/:id` - Get single sweet (Protected)
- `PUT /api/sweets/:id` - Update sweet (Protected)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)

### Inventory
- `POST /api/sweets/:id/purchase` - Purchase sweet (Protected)
- `POST /api/sweets/:id/restock` - Restock sweet (Admin only)
- `GET /api/sweets/:id/inventory` - Check inventory (Protected)

---

## 🧪 Testing Guidelines

### Backend Testing Pattern (TDD)
```
1. Write test first (Red)
2. Run test - should fail
3. Write minimal code to pass (Green)
4. Refactor code (Refactor)
5. Commit with AI co-authorship if used
```

### Running Tests
```bash
# Run all tests
npm test

# Run specific test file
npm test -- auth.test.ts

# Run with coverage
npm test -- --coverage

# Watch mode (reruns on file change)
npm test -- --watch
```

### Test Coverage Goals
- **Backend**: Minimum 80% coverage
- **Frontend**: Minimum 75% coverage
- **Critical paths**: 100% coverage

---

## 🔐 Environment Variables

Create `.env` file in backend root:

```env
# Server
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweet_shop
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRY=24h

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📦 Compilation & Build Commands

### Backend Build
```bash
# TypeScript compilation
npm run build

# Output: dist/ directory with compiled JavaScript

# Production start
npm run start
```

### Frontend Build
```bash
# Create optimized production build
npm run build

# Output: build/ directory

# Preview production build
npm run preview
```

### Full Build Pipeline
```bash
# Build both backend and frontend
npm run build:all

# Run linting
npm run lint

# Format code
npm run format
```

---

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error**
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Verify credentials in .env
# Ensure database exists:
psql -U postgres -c "CREATE DATABASE sweet_shop;"
```

**Port Already in Use**
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

**Module Not Found**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**CORS Issues**
```
Check backend CORS configuration in app.ts
Frontend URL must be in allowed origins
```

---

## 📈 Git Workflow & AI Co-authorship

### Commit with AI Co-author
```bash
git commit -m "feat: Add user registration endpoint

Used ChatGPT to generate initial endpoint structure
and bcrypt password hashing implementation.

Co-authored-by: ChatGPT <gpt@openai.com>"
```

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

Co-authored-by: AI Tool Name <email@example.com>
```

Types: `feat`, `fix`, `test`, `refactor`, `docs`, `chore`

---

## 📊 Next Steps After Setup

1. **Run Backend Tests**
   ```bash
   npm test -- --coverage
   ```

2. **Verify API**
   ```bash
   curl -X GET http://localhost:5000/api/health
   ```

3. **Test Frontend**
   ```bash
   npm test
   ```

4. **Deploy**
   - Backend: Heroku / Railway / Render
   - Frontend: Vercel / Netlify

---

## 📚 Additional Resources

- [Jest Documentation](https://jestjs.io/)
- [Express Best Practices](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [JWT Introduction](https://jwt.io/)

---

## ✅ Verification Checklist

- [ ] Database created and migrated
- [ ] Backend starts without errors
- [ ] All backend tests passing (npm test)
- [ ] Frontend starts without errors
- [ ] Can register and login
- [ ] Can view sweets list
- [ ] Can search/filter sweets
- [ ] Can purchase sweets
- [ ] Admin can add/update/delete sweets
- [ ] Frontend tests passing
- [ ] Code coverage above minimum
- [ ] README with AI usage documented
- [ ] Git history shows Red-Green-Refactor pattern

---

**Happy coding! 🚀**
