const request = require('supertest');
const app = require('../server');
const { connectDB, mongoose } = require('../config/database');
const { Employee, Task } = require('../models');

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.MONGO_URI_TEST = 'mongodb://localhost:27017/employee_tracker_test';
  await connectDB();
  await Employee.deleteMany({});
  await Task.deleteMany({});
});

afterAll(async () => {
  await Employee.deleteMany({});
  await Task.deleteMany({});
  await mongoose.connection.close();
});

describe('API Tests', () => {
  let employeeId;
  let taskId;

  test('POST /api/employees - Create employee', async () => {
    const res = await request(app)
      .post('/api/employees')
      .send({ name: 'Test User', email: 'test@example.com', role: 'developer' });
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.name).toBe('Test User');
    employeeId = res.body._id;
  });

  test('GET /api/employees - List employees', async () => {
    const res = await request(app).get('/api/employees');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('POST /api/tasks - Create task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Test Task',
        description: 'Test description',
        status: 'todo',
        priority: 'high',
        assigneeId: employeeId
      });
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.title).toBe('Test Task');
    taskId = res.body._id;
  });

  test('GET /api/dashboard - Get dashboard stats', async () => {
    const res = await request(app).get('/api/dashboard');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('totalTasks');
    expect(res.body).toHaveProperty('completedTasks');
    expect(res.body).toHaveProperty('completionRate');
  });
});
