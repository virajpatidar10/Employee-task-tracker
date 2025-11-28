# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All write operations (POST, PUT, DELETE) can be protected with JWT authentication. To use authentication:

1. Login to get a token
2. Include token in Authorization header: `Bearer <token>`

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "alice@company.com"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@company.com",
    "role": "admin"
  }
}
```

## Employees API

### List All Employees
```http
GET /api/employees
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@company.com",
    "role": "admin",
    "createdAt": "2025-11-28T10:00:00.000Z",
    "updatedAt": "2025-11-28T10:00:00.000Z"
  }
]
```

### Get Employee by ID
```http
GET /api/employees/:id
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@company.com",
  "role": "admin",
  "createdAt": "2025-11-28T10:00:00.000Z",
  "updatedAt": "2025-11-28T10:00:00.000Z",
  "tasks": [
    {
      "id": 1,
      "title": "Design new landing page",
      "status": "inprogress",
      "priority": "high"
    }
  ]
}
```

**Error (404 Not Found):**
```json
{
  "error": "Employee not found"
}
```

### Create Employee
```http
POST /api/employees
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@company.com",
  "role": "developer"
}
```

**Response (201 Created):**
```json
{
  "id": 5,
  "name": "John Doe",
  "email": "john@company.com",
  "role": "developer",
  "createdAt": "2025-11-28T12:00:00.000Z",
  "updatedAt": "2025-11-28T12:00:00.000Z"
}
```

**Validation Error (400 Bad Request):**
```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### Update Employee
```http
PUT /api/employees/:id
Content-Type: application/json

{
  "name": "John Doe Updated",
  "email": "john.updated@company.com",
  "role": "manager"
}
```

**Response (200 OK):**
```json
{
  "id": 5,
  "name": "John Doe Updated",
  "email": "john.updated@company.com",
  "role": "manager",
  "createdAt": "2025-11-28T12:00:00.000Z",
  "updatedAt": "2025-11-28T12:30:00.000Z"
}
```

### Delete Employee
```http
DELETE /api/employees/:id
```

**Response (200 OK):**
```json
{
  "message": "Employee deleted successfully"
}
```

## Tasks API

### List Tasks (with filters)
```http
GET /api/tasks?status=todo&assigneeId=1&q=design&page=1&limit=10
```

**Query Parameters:**
- `status` (optional): Filter by status (todo, inprogress, done)
- `assigneeId` (optional): Filter by assignee ID
- `q` (optional): Search in task title
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response (200 OK):**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Design new landing page",
      "description": "Create mockups for the new product landing page",
      "status": "inprogress",
      "priority": "high",
      "assigneeId": 3,
      "dueDate": "2025-12-15T00:00:00.000Z",
      "createdAt": "2025-11-28T10:00:00.000Z",
      "updatedAt": "2025-11-28T10:00:00.000Z",
      "assignee": {
        "id": 3,
        "name": "Carol Williams",
        "email": "carol@company.com",
        "role": "designer"
      }
    }
  ],
  "pagination": {
    "total": 8,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

### Get Task by ID
```http
GET /api/tasks/:id
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Design new landing page",
  "description": "Create mockups for the new product landing page",
  "status": "inprogress",
  "priority": "high",
  "assigneeId": 3,
  "dueDate": "2025-12-15T00:00:00.000Z",
  "createdAt": "2025-11-28T10:00:00.000Z",
  "updatedAt": "2025-11-28T10:00:00.000Z",
  "assignee": {
    "id": 3,
    "name": "Carol Williams",
    "email": "carol@company.com",
    "role": "designer"
  }
}
```

### Create Task
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description here",
  "status": "todo",
  "priority": "medium",
  "assigneeId": 1,
  "dueDate": "2025-12-31"
}
```

**Response (201 Created):**
```json
{
  "id": 9,
  "title": "New Task",
  "description": "Task description here",
  "status": "todo",
  "priority": "medium",
  "assigneeId": 1,
  "dueDate": "2025-12-31T00:00:00.000Z",
  "createdAt": "2025-11-28T12:00:00.000Z",
  "updatedAt": "2025-11-28T12:00:00.000Z",
  "assignee": {...}
}
```

**Validation Error (400 Bad Request):**
```json
{
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

**Assignee Not Found (400 Bad Request):**
```json
{
  "error": "Assignee does not exist"
}
```

### Update Task
```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Updated Task Title",
  "status": "done",
  "priority": "high"
}
```

**Response (200 OK):**
```json
{
  "id": 9,
  "title": "Updated Task Title",
  "description": "Task description here",
  "status": "done",
  "priority": "high",
  "assigneeId": 1,
  "dueDate": "2025-12-31T00:00:00.000Z",
  "createdAt": "2025-11-28T12:00:00.000Z",
  "updatedAt": "2025-11-28T12:30:00.000Z",
  "assignee": {...}
}
```

### Delete Task
```http
DELETE /api/tasks/:id
```

**Response (200 OK):**
```json
{
  "message": "Task deleted successfully"
}
```

## Dashboard API

### Get Dashboard Statistics
```http
GET /api/dashboard
```

**Response (200 OK):**
```json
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

## Error Responses

### 400 Bad Request
Invalid input or validation error
```json
{
  "error": "Validation error",
  "details": [...]
}
```

### 401 Unauthorized
Missing or invalid authentication token
```json
{
  "error": "Access token required"
}
```

### 403 Forbidden
Insufficient permissions
```json
{
  "error": "Admin access required"
}
```

### 404 Not Found
Resource not found
```json
{
  "error": "Task not found"
}
```

### 500 Internal Server Error
Server error
```json
{
  "error": "Internal server error"
}
```

## Status Codes

- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Validation error or invalid input
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Data Models

### Employee
```typescript
{
  id: number
  name: string
  email: string (unique)
  role: 'admin' | 'user' | 'manager' | 'developer' | 'designer'
  createdAt: Date
  updatedAt: Date
}
```

### Task
```typescript
{
  id: number
  title: string
  description: string | null
  status: 'todo' | 'inprogress' | 'done'
  priority: 'low' | 'medium' | 'high'
  assigneeId: number | null
  dueDate: Date | null
  createdAt: Date
  updatedAt: Date
}
```
