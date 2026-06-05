# 🎯 Smart Event & Community Management System

A full-stack MERN application for managing community events with user registration and admin dashboard.

## Tech Stack
- **Frontend:** React.js + React Router + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas (cloud)
- **Authentication:** JWT (JSON Web Tokens)

## Features
- User signup/login with JWT authentication
- Browse and register for community events
- Admin dashboard with analytics
- Event CRUD operations (Create, Read, Update, Delete)
- Role-based access (User vs Admin)
- Registration management

---

## 🚀 How to Run

### Step 1: Setup MongoDB Atlas (Free)
1. Go to https://cloud.mongodb.com
2. Create a free account
3. Create a FREE cluster (choose M0 Sandbox)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Paste it in `server/.env` file (replace the MONGO_URI value)
7. IMPORTANT: Replace `<password>` with your actual database password

### Step 2: Start the Backend
```bash
cd server
npm install
npm run dev
```
Server will start on http://localhost:5000

### Step 3: Start the Frontend (will setup on Day 8)
```bash
cd client
npm install
npm start
```
Frontend will start on http://localhost:3000

---

## 📁 Project Structure
```
smart-event-manager/
├── client/          → React frontend
├── server/          → Express backend
│   ├── config/      → Database connection
│   ├── controllers/ → Route logic
│   ├── middleware/   → Auth middleware
│   ├── models/      → MongoDB schemas
│   ├── routes/      → API endpoints
│   └── server.js    → Entry point
└── README.md
```

## 👤 Roles
- **User:** Browse events, register, view my registrations
- **Admin:** Create/edit/delete events, view all registrations, dashboard stats
