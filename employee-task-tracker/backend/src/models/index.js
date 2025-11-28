const { mongoose } = require('../config/database');
const Employee = require('./Employee');
const Task = require('./Task');

module.exports = {
  mongoose,
  Employee,
  Task
};
