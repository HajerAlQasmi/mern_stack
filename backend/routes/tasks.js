const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// PUT /api/tasks/:id
router.put('/:id', taskController.updateTask);

// DELETE /api/tasks/:id
router.delete('/:id', taskController.deleteTask);

module.exports = router;
