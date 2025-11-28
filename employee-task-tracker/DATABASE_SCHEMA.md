# Database Schema Documentation

## Overview

The Employee Task Tracker uses MongoDB as its database with Mongoose as the ODM (Object Document Mapper). The database consists of two main collections: `employees` and `tasks`.

## Database Information

- **Database Name**: `employee_tracker`
- **Database Type**: MongoDB (NoSQL Document Database)
- **ODM**: Mongoose
- **Connection**: MongoDB connection string (see .env file)

## Collections

### 1. employees

Stores information about employees in the organization.

#### Schema Definition

```javascript
{
  _id: ObjectId,              // Auto-generated unique identifier
  name: String,               // Employee full name (required)
  email: String,              // Employee email (required, unique)
  role: String,               // Employee role (required)
  createdAt: Date,            // Auto-generated creation timestamp
  updatedAt: Date             // Auto-generated update timestamp
}
```

#### Field Details

| Field | Type | Required | Unique | Default | Validation |
|-------|------|----------|--------|---------|------------|
| _id | ObjectId | Yes (auto) | Yes | Auto-generated | MongoDB ObjectId |
| name | String | Yes | No | - | Not empty, trimmed |
| email | String | Yes | Yes | - | Valid email format, lowercase |
| role | String | Yes | No | 'user' | Enum: ['admin', 'user', 'manager', 'developer', 'designer'] |
| createdAt | Date | Yes (auto) | No | Current date | ISO 8601 date |
| updatedAt | Date | Yes (auto) | No | Current date | ISO 8601 date |

#### Indexes

```javascript
// Unique index on email
{ email: 1 }  // Ensures email uniqueness
```

#### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Alice Johnson",
  "email": "alice@company.com",
  "role": "admin",
  "createdAt": "2025-11-28T10:00:00.000Z",
  "updatedAt": "2025-11-28T10:00:00.000Z"
}
```

#### Mongoose Model

```javascript
const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  role: {
    type: String,
    required: true,
    enum: ['admin', 'user', 'manager', 'developer', 'designer'],
    default: 'user'
  }
}, {
  timestamps: true
});
```

---

### 2. tasks

Stores task information with references to employees.

#### Schema Definition

```javascript
{
  _id: ObjectId,              // Auto-generated unique identifier
  title: String,              // Task title (required)
  description: String,        // Task description (optional)
  status: String,             // Task status (required)
  priority: String,           // Task priority (required)
  assigneeId: ObjectId,       // Reference to employee (optional)
  dueDate: Date,              // Task due date (optional)
  createdAt: Date,            // Auto-generated creation timestamp
  updatedAt: Date             // Auto-generated update timestamp
}
```

#### Field Details

| Field | Type | Required | Default | Validation |
|-------|------|----------|---------|------------|
| _id | ObjectId | Yes (auto) | Auto-generated | MongoDB ObjectId |
| title | String | Yes | - | Not empty, trimmed |
| description | String | No | null | Trimmed |
| status | String | Yes | 'todo' | Enum: ['todo', 'inprogress', 'done'] |
| priority | String | Yes | 'medium' | Enum: ['low', 'medium', 'high'] |
| assigneeId | ObjectId | No | null | Valid ObjectId, references employees._id |
| dueDate | Date | No | null | ISO 8601 date |
| createdAt | Date | Yes (auto) | Current date | ISO 8601 date |
| updatedAt | Date | Yes (auto) | Current date | ISO 8601 date |

#### Indexes

```javascript
// Index on assigneeId for faster lookups
{ assigneeId: 1 }

// Compound index for filtering
{ status: 1, assigneeId: 1 }
```

#### Relationships

- **assigneeId** → References `employees._id`
- Relationship Type: Many-to-One (many tasks can be assigned to one employee)
- On Delete: Set assigneeId to null (tasks remain but become unassigned)

#### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Design new landing page",
  "description": "Create mockups for the new product landing page",
  "status": "inprogress",
  "priority": "high",
  "assigneeId": "507f1f77bcf86cd799439011",
  "dueDate": "2025-12-15T00:00:00.000Z",
  "createdAt": "2025-11-28T10:00:00.000Z",
  "updatedAt": "2025-11-28T11:30:00.000Z"
}
```

#### Mongoose Model

```javascript
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    required: true,
    enum: ['todo', 'inprogress', 'done'],
    default: 'todo'
  },
  priority: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  assigneeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    default: null
  },
  dueDate: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});
```

---

## Relationships

### Employee → Tasks (One-to-Many)

```
employees (1) ←──── (N) tasks
    _id                assigneeId
```

- One employee can have multiple tasks
- Tasks reference employees via `assigneeId`
- When an employee is deleted, their tasks become unassigned (assigneeId = null)

### Relationship Queries

#### Get Employee with Tasks
```javascript
const employee = await Employee.findById(id);
const tasks = await Task.find({ assigneeId: employee._id });
```

#### Get Task with Assignee
```javascript
const task = await Task.findById(id).populate('assigneeId');
```

---

## Sample Data

### Sample Employees

```json
[
  {
    "name": "Alice Johnson",
    "email": "alice@company.com",
    "role": "admin"
  },
  {
    "name": "Bob Smith",
    "email": "bob@company.com",
    "role": "developer"
  },
  {
    "name": "Carol Williams",
    "email": "carol@company.com",
    "role": "designer"
  },
  {
    "name": "David Brown",
    "email": "david@company.com",
    "role": "manager"
  }
]
```

### Sample Tasks

```json
[
  {
    "title": "Design new landing page",
    "description": "Create mockups for the new product landing page",
    "status": "inprogress",
    "priority": "high",
    "assigneeId": "<Carol's ObjectId>",
    "dueDate": "2025-12-15"
  },
  {
    "title": "Implement user authentication",
    "description": "Add JWT-based authentication to the API",
    "status": "done",
    "priority": "high",
    "assigneeId": "<Bob's ObjectId>",
    "dueDate": "2025-11-30"
  },
  {
    "title": "Write API documentation",
    "description": "Document all REST API endpoints with examples",
    "status": "todo",
    "priority": "medium",
    "assigneeId": "<Bob's ObjectId>",
    "dueDate": "2025-12-20"
  }
]
```

---

## Database Operations

### Seeding the Database

Run the seed script to populate the database with sample data:

```bash
cd backend
npm run seed
```

This will:
1. Clear existing data
2. Create 4 sample employees
3. Create 8 sample tasks
4. Link tasks to employees

### Clearing the Database

```javascript
// Using MongoDB shell
use employee_tracker
db.employees.deleteMany({})
db.tasks.deleteMany({})
```

### Backup and Restore

#### Backup
```bash
mongodump --db employee_tracker --out ./backup
```

#### Restore
```bash
mongorestore --db employee_tracker ./backup/employee_tracker
```

---

## Validation Rules

### Employee Validation

1. **Name**: Required, non-empty string
2. **Email**: Required, unique, valid email format
3. **Role**: Required, must be one of: admin, user, manager, developer, designer

### Task Validation

1. **Title**: Required, non-empty string
2. **Description**: Optional string
3. **Status**: Required, must be one of: todo, inprogress, done
4. **Priority**: Required, must be one of: low, medium, high
5. **AssigneeId**: Optional, must be valid ObjectId and reference existing employee
6. **DueDate**: Optional, must be valid date

---

## Performance Considerations

### Indexes

The following indexes are automatically created:

1. **employees.email**: Unique index for fast email lookups
2. **tasks.assigneeId**: Index for filtering tasks by assignee
3. **_id fields**: Default unique index on all _id fields

### Query Optimization

1. Use `.select()` to limit returned fields
2. Use `.lean()` for read-only queries (faster)
3. Use `.populate()` carefully to avoid N+1 queries
4. Add compound indexes for frequently used filter combinations

---

## Migration Notes

### From SQL to MongoDB

Key differences from traditional SQL databases:

1. **No Migrations**: MongoDB is schema-less, no migration files needed
2. **ObjectId vs Integer**: Uses ObjectId instead of auto-increment integers
3. **Embedded vs Referenced**: Can embed or reference related data
4. **Flexible Schema**: Can add fields without altering table structure

### Schema Evolution

To add new fields:
1. Update Mongoose model
2. New documents will have the field
3. Old documents won't break (schema-less)
4. Use default values for backward compatibility

---

## Connection String

### Development
```
mongodb://localhost:27017/employee_tracker
```

### Production (MongoDB Atlas)
```
mongodb+srv://username:password@cluster.mongodb.net/employee_tracker?retryWrites=true&w=majority
```

### Docker
```
mongodb://mongo:27017/employee_tracker
```

---

## Database Statistics

After seeding:
- **Total Employees**: 4
- **Total Tasks**: 8
- **Tasks by Status**:
  - To Do: 4
  - In Progress: 2
  - Done: 2
- **Tasks by Priority**:
  - High: 3
  - Medium: 4
  - Low: 1

---

## Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [MONGODB_SETUP.md](./MONGODB_SETUP.md) - Setup instructions
