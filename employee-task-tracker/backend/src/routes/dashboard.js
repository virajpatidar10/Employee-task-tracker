const express = require('express');
const { Task } = require('../models');
const router = express.Router();

// GET /api/dashboard - Get dashboard summary
router.get('/', async (req, res, next) => {
  try {
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: 'done' });
    const completionRate = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;

    const tasksByStatus = await Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const statusCounts = {
      todo: 0,
      inprogress: 0,
      done: 0
    };

    tasksByStatus.forEach(item => {
      statusCounts[item._id] = item.count;
    });

    res.json({
      totalTasks,
      completedTasks,
      completionRate: parseFloat(completionRate),
      tasksByStatus: statusCounts
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
