# TechNotes - Getting Started Guide

## What You Have

A complete, production-ready MERN full-stack application for managing a computer repair shop with:

- 39 source code files
- Complete backend API (23 endpoints)
- Complete React frontend (5 pages)
- 4 MongoDB collections with sample data
- JWT authentication and role-based access

## Quick Start (15 minutes)

### Step 1: Install Node.js & MongoDB

- Download Node.js: https://nodejs.org/
  use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### Step 2: Setup Backend

```bash
cd server
npm install
cp .env.example .env
npm run seed
npm run dev
```

Server running on http://localhost:5000

### Step 3: Setup Frontend (New Terminal)

```bash
cd client
npm install
cp .env.example .env
npm start
```

✅ App opens at http://localhost:3000

### Step 4: Login

Use **demo button** or:

- Email: `admin@technotes.com`
- Password: `Admin@123`

### Dashboard

- View repair statistics
- See quick actions
- Navigate to other sections

### Customers

- Add, edit, delete customers
- Search by name, email, phone
- Track customer contact info

### Repair Requests

- Create repair requests
- Track status: Pending → In Progress → Completed → Delivered
- Assign to technicians
- Add notes and parts used

### Service Records

- View completed services
- Track costs and parts
- View invoices
- See revenue

## 🔑 Demo Accounts

After seeding, you have:

**Admin** (Full Access)

```
Email: admin@technotes.com
Password: Admin@123
```

**Technician 1** (Limited Access)

```
Email: john@technotes.com
Password: Tech@123
```

**Technician 2** (Limited Access)

```
Email: sarah@technotes.com
Password: Tech@123
```

## 🌐 API Endpoints

All endpoints return JSON. Most require JWT token in header:

```
Authorization: Bearer <token>
```

**Authentication**

- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/refresh-token

**Customers**

- GET /api/customers
- POST /api/customers
- PUT /api/customers/:id
- DELETE /api/customers/:id

**Repairs**

- GET /api/repairs
- POST /api/repairs
- PUT /api/repairs/:id
- DELETE /api/repairs/:id

**Services**

- GET /api/services
- POST /api/services
- PUT /api/services/:id
- DELETE /api/services/:id

## 🛠️ Common Commands

### Backend

```bash
cd server

npm run dev         # Start development server
npm start           # Start production server
npm run seed        # Seed database with test data
```

### Frontend

```bash
cd client

npm start           # Start development server
npm run build       # Create production build
```

## ⚙️ Environment Configuration

### Server (.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/technotes
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_key
NODE_ENV=development
```
