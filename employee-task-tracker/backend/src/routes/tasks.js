const express = require('express');
const { body, validationResult } = require('express-validator');
const { Task, Employee } = require('../models');
const router = express.Router();

// Validation middleware
const validateTask = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').optional().trim(),
  body('status').optional().isIn(['todo', 'inprogress', 'done']).withMessage('Invalid status'),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  body('assigneeId').optional(),
  body('dueDate').optional().isISO8601().withMessage('Invalid date format')
];

// GET /api/tasks - List tasks with filters and pagination
router.get('/', async (req, res, next) => {
  try {
    const { status, assigneeId, q, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (assigneeId) query.assigneeId = assigneeId;
    if (q) query.title = { $regex: q, $options: 'i' };

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [tasks, total] = await Promise.all([
      Task.find(query)
        .populate('assigneeId', 'name email role')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(skip),
      Task.countDocuments(query)
    ]);

    // Transform to match frontend expectations
    const transformedTasks = tasks.map(task => {
      const taskObj = task.toObject();
      taskObj.assignee = taskObj.assigneeId;
      delete taskObj.assigneeId;
      return taskObj;
    });

    res.json({
      tasks: transformedTasks,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/tasks/:id - Get task detail
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assigneeId', 'name email role');

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const taskObj = task.toObject();
    taskObj.assignee = taskObj.assigneeId;
    delete taskObj.assigneeId;

    res.json(taskObj);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Task not found' });
    }
    next(error);
  }
});

// POST /api/tasks - Create new task
router.post('/', validateTask, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, status, priority, assigneeId, dueDate } = req.body;

    // Validate assignee exists
    if (assigneeId) {
      const assignee = await Employee.findById(assigneeId);
      if (!assignee) {
        return res.status(400).json({ error: 'Assignee does not exist' });
      }
    }

    const task = await Task.create({
      title,
      description,
      status: status || 'todo',
      priority: priority || 'medium',
      assigneeId: assigneeId || null,
      dueDate
    });

    const taskWithAssignee = await Task.findById(task._id)
      .populate('assigneeId', 'name email role');

    const taskObj = taskWithAssignee.toObject();
    taskObj.assignee = taskObj.assigneeId;
    delete taskObj.assigneeId;

    res.status(201).json(taskObj);
  } catch (error) {
    next(error);
  }
});

// PUT /api/tasks/:id - Update task
router.put('/:id', validateTask, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, status, priority, assigneeId, dueDate } = req.body;

    // Validate assignee exists
    if (assigneeId) {
      const assignee = await Employee.findById(assigneeId);
      if (!assignee) {
        return res.status(400).json({ error: 'Assignee does not exist' });
      }
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, priority, assigneeId, dueDate },
      { new: true, runValidators: true }
    ).populate('assigneeId', 'name email role');

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const taskObj = task.toObject();
    taskObj.assignee = taskObj.assigneeId;
    delete taskObj.assigneeId;

    res.json(taskObj);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Task not found' });
    }
    next(error);
  }
});

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Task not found' });
    }
    next(error);
  }
});

module.exports = router;
