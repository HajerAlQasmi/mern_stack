const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

// GET /api/projects
router.get('/', projectController.getAllProjects);

// POST /api/projects
router.post('/', projectController.createProject);

// PUT /api/projects/:id
router.put('/:id', projectController.updateProject);

// DELETE /api/projects/:id
router.delete('/:id', projectController.deleteProject);

// GET /api/projects/:id/tasks
router.get('/:id/tasks', projectController.getTasksForProject);

// POST /api/projects/:id/tasks
router.post('/:id/tasks', projectController.createTaskForProject);

module.exports = router;
