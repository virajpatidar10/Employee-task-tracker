const mongoose = require('mongoose');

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
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for tasks
employeeSchema.virtual('tasks', {
  ref: 'Task',
  localField: '_id',
  foreignField: 'assigneeId'
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;
