const express = require('express');
const { body, validationResult } = require('express-validator');
const { Employee, Task } = require('../models');
const router = express.Router();

// Validation middleware
const validateEmployee = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('role').optional().isIn(['admin', 'user', 'manager', 'developer', 'designer'])
    .withMessage('Invalid role')
];

// GET /api/employees - List all employees
router.get('/', async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    next(error);
  }
});

// GET /api/employees/:id - Get employee with assigned tasks
router.get('/:id', async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const tasks = await Task.find({ assigneeId: employee._id }).sort({ createdAt: -1 });
    
    const employeeWithTasks = employee.toObject();
    employeeWithTasks.tasks = tasks;

    res.json(employeeWithTasks);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Employee not found' });
    }
    next(error);
  }
});

// POST /api/employees - Create new employee
router.post('/', validateEmployee, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, role } = req.body;
    
    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const employee = await Employee.create({ name, email, role: role || 'user' });
    res.status(201).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    next(error);
  }
});

// PUT /api/employees/:id - Update employee
router.put('/:id', validateEmployee, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, role } = req.body;
    
    // Check if email is taken by another employee
    const existingEmployee = await Employee.findOne({ 
      email, 
      _id: { $ne: req.params.id } 
    });
    if (existingEmployee) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, email, role },
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Employee not found' });
    }
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    next(error);
  }
});

// DELETE /api/employees/:id - Delete employee
router.delete('/:id', async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    // Set assigneeId to null for all tasks assigned to this employee
    await Task.updateMany(
      { assigneeId: req.params.id },
      { assigneeId: null }
    );

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Employee not found' });
    }
    next(error);
  }
});

module.exports = router;
