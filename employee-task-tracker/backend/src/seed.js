const { connectDB } = require('./config/database');
const { Employee, Task } = require('./models');

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await connectDB();
    
    console.log('Clearing existing data...');
    await Employee.deleteMany({});
    await Task.deleteMany({});
    
    console.log('Seeding database...');
    
    // Create employees
    const employees = await Employee.create([
      { name: 'Alice Johnson', email: 'alice@company.com', role: 'admin' },
      { name: 'Bob Smith', email: 'bob@company.com', role: 'developer' },
      { name: 'Carol Williams', email: 'carol@company.com', role: 'designer' },
      { name: 'David Brown', email: 'david@company.com', role: 'manager' }
    ]);

    console.log(`✓ Created ${employees.length} employees`);

    // Create tasks
    const tasks = await Task.create([
      {
        title: 'Design new landing page',
        description: 'Create mockups for the new product landing page',
        status: 'inprogress',
        priority: 'high',
        assigneeId: employees[2]._id,
        dueDate: new Date('2025-12-15')
      },
      {
        title: 'Implement user authentication',
        description: 'Add JWT-based authentication to the API',
        status: 'done',
        priority: 'high',
        assigneeId: employees[1]._id,
        dueDate: new Date('2025-11-30')
      },
      {
        title: 'Write API documentation',
        description: 'Document all REST API endpoints with examples',
        status: 'todo',
        priority: 'medium',
        assigneeId: employees[1]._id,
        dueDate: new Date('2025-12-20')
      },
      {
        title: 'Setup CI/CD pipeline',
        description: 'Configure automated testing and deployment',
        status: 'inprogress',
        priority: 'high',
        assigneeId: employees[3]._id,
        dueDate: new Date('2025-12-10')
      },
      {
        title: 'Database optimization',
        description: 'Add indexes and optimize slow queries',
        status: 'todo',
        priority: 'medium',
        assigneeId: employees[1]._id,
        dueDate: new Date('2025-12-25')
      },
      {
        title: 'Mobile responsive design',
        description: 'Ensure all pages work on mobile devices',
        status: 'todo',
        priority: 'high',
        assigneeId: employees[2]._id,
        dueDate: new Date('2025-12-18')
      },
      {
        title: 'Code review process',
        description: 'Establish code review guidelines and process',
        status: 'done',
        priority: 'low',
        assigneeId: employees[3]._id,
        dueDate: new Date('2025-11-25')
      },
      {
        title: 'Performance testing',
        description: 'Run load tests and identify bottlenecks',
        status: 'todo',
        priority: 'medium',
        assigneeId: employees[1]._id,
        dueDate: new Date('2025-12-30')
      }
    ]);

    console.log(`✓ Created ${tasks.length} tasks`);
    console.log('✓ Seeding completed successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
