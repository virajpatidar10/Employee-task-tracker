# Employee Task Tracker

A full-stack web application for managing employees and tasks with a REST API backend, MongoDB database, and responsive React frontend.

## 🎥 Demo Video

Watch the full application walkthrough and demo:

[![Watch Demo Video](https://img.shields.io/badge/▶️_Watch_Demo-Loom-purple?style=for-the-badge&logo=loom)](https://www.loom.com/share/516fe1e3f04c4836b94e823993dc0fa5)

**[Click here to watch the demo video](https://www.loom.com/share/516fe1e3f04c4836b94e823993dc0fa5)**

## 📋 Table of Contents

- [Demo Video](#demo-video)
- [Tech Stack](#tech-stack)
- [Architecture Overview](#architecture-overview)
- [Features](#features)
- [Setup & Installation](#setup--installation)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Screenshots & Video Demo](#screenshots--video-demo)
- [Assumptions & Limitations](#assumptions--limitations)

## 🚀 Tech Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 (responsive design)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Testing**: Jest + Supertest

### DevOps
- **Containerization**: Docker + Docker Compose
- **Code Quality**: ESLint + Prettier
- **Development**: Nodemon (hot reload)

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Layer                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  React Frontend (Port 3000)                          │  │
│  │  - Dashboard, Employees, Tasks Pages                 │  │
│  │  - Responsive UI Components                          │  │
│  │  - Axios API Client                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTP/REST
┌─────────────────────────────────────────────────────────────┐
│                      Application Layer                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Express.js Backend (Port 5000)                      │  │
│  │  - REST API Endpoints                                │  │
│  │  - JWT Authentication                                │  │
│  │  - Request Validation                                │  │
│  │  - Error Handling                                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓ Mongoose ODM
┌─────────────────────────────────────────────────────────────┐
│                       Database Layer                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  MongoDB (Port 27017)                                │  │
│  │  - employees collection                              │  │
│  │  - tasks collection                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## ✨ Features

### Employee Management
- ✅ Create, Read, Update, Delete employees
- ✅ Employee fields: name, email, role
- ✅ Email validation and uniqueness
- ✅ View employee with assigned tasks

### Task Management
- ✅ Create, Read, Update, Delete tasks
- ✅ Task fields: title, description, status, priority, assignee, due date
- ✅ Status: To Do, In Progress, Done
- ✅ Priority: Low, Medium, High
- ✅ Filter by status and assignee
- ✅ Search by title
- ✅ Quick status updates

### Dashboard
- ✅ Total tasks count
- ✅ Completed tasks count
- ✅ Completion rate percentage
- ✅ Visual chart by status

### Additional Features
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Input validation
- ✅ Error handling
- ✅ RESTful API design

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB 7+ (or use Docker)
- Git

### Option 1: Docker (Recommended)

```bash
# Clone repository
git clone <repository-url>
cd employee-task-tracker

# Start all services
docker-compose up --build
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: localhost:27017

### Option 2: Local Development

#### 1. Install MongoDB

**Windows**: Download from https://www.mongodb.com/try/download/community  
**Mac**: `brew install mongodb-community && brew services start mongodb-community`  
**Linux**: See https://docs.mongodb.com/manual/installation/

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Seed database with sample data
npm run seed

# Start development server
npm run dev
```

Backend will run on http://localhost:5000

#### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on http://localhost:3000

### Environment Variables

#### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/employee_tracker
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "alice@company.com"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@company.com",
    "role": "admin"
  }
}
```

### Employees

#### List All Employees
```http
GET /api/employees

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@company.com",
    "role": "admin",
    "createdAt": "2025-11-28T10:00:00.000Z",
    "updatedAt": "2025-11-28T10:00:00.000Z"
  }
]
```

#### Get Employee by ID
```http
GET /api/employees/:id

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Alice Johnson",
  "email": "alice@company.com",
  "role": "admin",
  "tasks": [...]
}
```

#### Create Employee
```http
POST /api/employees
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@company.com",
  "role": "developer"
}

Response: 201 Created
```

#### Update Employee
```http
PUT /api/employees/:id
Content-Type: application/json

{
  "name": "John Doe Updated",
  "email": "john.updated@company.com",
  "role": "manager"
}

Response: 200 OK
```

#### Delete Employee
```http
DELETE /api/employees/:id

Response: 200 OK
{
  "message": "Employee deleted successfully"
}
```

### Tasks

#### List Tasks (with filters)
```http
GET /api/tasks?status=todo&assigneeId=507f1f77bcf86cd799439011&q=design&page=1&limit=10

Query Parameters:
- status: Filter by status (todo, inprogress, done)
- assigneeId: Filter by assignee ID
- q: Search in task title
- page: Page number (default: 1)
- limit: Items per page (default: 10)

Response: 200 OK
{
  "tasks": [...],
  "pagination": {
    "total": 8,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

#### Get Task by ID
```http
GET /api/tasks/:id

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Design new landing page",
  "description": "Create mockups...",
  "status": "inprogress",
  "priority": "high",
  "assigneeId": "507f1f77bcf86cd799439011",
  "dueDate": "2025-12-15",
  "assignee": {...}
}
```

#### Create Task
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "status": "todo",
  "priority": "medium",
  "assigneeId": "507f1f77bcf86cd799439011",
  "dueDate": "2025-12-31"
}

Response: 201 Created
```

#### Update Task
```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "status": "done"
}

Response: 200 OK
```

#### Delete Task
```http
DELETE /api/tasks/:id

Response: 200 OK
{
  "message": "Task deleted successfully"
}
```

### Dashboard

#### Get Dashboard Statistics
```http
GET /api/dashboard

Response: 200 OK
{
  "totalTasks": 8,
  "completedTasks": 2,
  "completionRate": 25.0,
  "tasksByStatus": {
    "todo": 4,
    "inprogress": 2,
    "done": 2
  }
}
```

### Error Responses

#### 400 Bad Request
```json
{
  "error": "Validation error",
  "details": [...]
}
```

#### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

#### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## 🗄️ Database Schema

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for detailed schema documentation.

### Collections

#### employees
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  role: String (enum: ['admin', 'user', 'manager', 'developer', 'designer']),
  createdAt: Date,
  updatedAt: Date
}
```

#### tasks
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  status: String (enum: ['todo', 'inprogress', 'done']),
  priority: String (enum: ['low', 'medium', 'high']),
  assigneeId: ObjectId (ref: 'Employee'),
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 📸 Screenshots & Video Demo

### 🎥 Full Application Demo
**[▶️ Watch Complete Demo Video on Loom](https://www.loom.com/share/516fe1e3f04c4836b94e823993dc0fa5)**

See the application in action with a full walkthrough of all features, including:
- Dashboard with statistics and charts
- Employee management (create, edit, delete)
- Task management with filters and search
- Responsive design demonstration
- Complete CRUD operations

---

### Dashboard
![Dashboard](./screenshots/dashboard.png)
*Dashboard showing total tasks (8), completed tasks (2), completion rate (25%), and visual chart by status*

### Employees Page
![Employees](./screenshots/employees.png)
*Employee management with card layout and dropdown menu actions*

### Tasks Page
![Tasks](./screenshots/tasks.png)
*Task management with filters, search, and status updates*

## 🧪 Testing

### Run Backend Tests
```bash
cd backend
npm test
```

Tests include:
- Employee CRUD operations
- Task CRUD operations
- Dashboard statistics
- Validation and error handling

## 📝 Sample Data

The application includes a seed script that populates the database with sample data:

**Employees (4)**:
- Alice Johnson (admin)
- Bob Smith (developer)
- Carol Williams (designer)
- David Brown (manager)

**Tasks (8)**:
- Various tasks with different statuses and priorities
- Assigned to different employees
- Mix of completed, in-progress, and todo tasks

To seed the database:
```bash
cd backend
npm run seed
```

## ⚠️ Assumptions & Limitations

### Assumptions
1. **Authentication**: Simplified JWT authentication without password hashing (for demo purposes)
2. **Single Tenant**: Application designed for single organization use
3. **Local Development**: Optimized for local development with MongoDB
4. **Browser Support**: Modern browsers (Chrome, Firefox, Edge, Safari)
5. **Network**: Backend and frontend run on localhost

### Limitations
1. **No Password Authentication**: Login uses email only (simplified for demo)
2. **No File Uploads**: Tasks and employees don't support file attachments
3. **No Real-time Updates**: Changes require manual refresh
4. **Basic Search**: Search only works on task titles
5. **No Pagination UI**: Backend supports pagination but frontend shows all results
6. **No Email Notifications**: No email alerts for task assignments or updates
7. **No Task Dependencies**: Tasks are independent, no parent-child relationships
8. **No Audit Trail**: No history of changes to tasks or employees
9. **MongoDB Required**: Application requires MongoDB to be running
10. **Single Language**: UI is in English only

### Future Enhancements
- Password-based authentication with bcrypt
- Real-time updates using WebSockets
- File upload functionality
- Email notifications
- Advanced search and filtering
- Task dependencies and subtasks
- Audit trail and activity logs
- Multi-language support
- Mobile app (React Native)
- Advanced reporting and analytics

## 📦 Project Structure

```
employee-task-tracker/
├── backend/                 # Backend API
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth & error handling
│   │   ├── __tests__/      # Test files
│   │   ├── server.js       # Express server
│   │   └── seed.js         # Database seeding
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/               # React frontend
│   ├── src/
│   │   ├── api/           # API client
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── screenshots/            # Application screenshots
├── docker-compose.yml      # Docker orchestration
├── DATABASE_SCHEMA.md      # Database schema documentation
├── API_DOCUMENTATION.md    # Detailed API docs
├── MONGODB_SETUP.md        # MongoDB setup guide
└── README.md              # This file
```

## 🚀 Deployment

### Production Considerations
1. Use MongoDB Atlas for cloud database
2. Set strong JWT_SECRET
3. Enable HTTPS
4. Configure CORS properly
5. Set up monitoring and logging
6. Use environment-specific configs
7. Enable rate limiting
8. Add request logging

### Deployment Platforms
- **Backend**: Railway, Render, Heroku
- **Frontend**: Netlify, Vercel, GitHub Pages
- **Database**: MongoDB Atlas (free tier available)

## 📄 License

MIT

## 👤 Author

ProU Internship Fullstack Track Project

---

**Version**: 1.0.0  
**Last Updated**: November 28, 2025
