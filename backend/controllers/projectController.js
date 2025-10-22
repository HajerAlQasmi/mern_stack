const Project = require('../models/Project');
const Task = require('../models/Task');

exports.getAllProjects = async (req, res, next) => {
  try {
    // Optionally get task counts per project
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const project = await Project.create({ name, description });
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

exports.updateProject = async (req, res, next) => {const Project = require('../models/Project');
const Task = require('../models/Task');

exports.getAllProjects = async (req, res, next) => {
  try {
    // Optionally get task counts per project
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const project = await Project.create({ name, description });
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

exports.updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    next(err);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Also delete tasks belonging to this project
    await Task.deleteMany({ projectId: id });

    res.json({ message: 'Project and related tasks deleted' });
  } catch (err) {
    next(err);
  }
};

exports.getTasksForProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    // Validate project exists
    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const tasks = await Task.find({ projectId: id }).sort({ createdAt: -1 });
    res.json({ project, tasks });
  } catch (err) {
    next(err);
  }
};

exports.createTaskForProject = async (req, res, next) => {
  try {
    const { id } = req.params; // project id
    const { title, description, status } = req.body;

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (!title) return res.status(400).json({ message: 'Task title required' });

    const task = await Task.create({ title, description, status, projectId: id });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

  try {
    const { id } = req.params;
    const project = await Project.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    next(err);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Also delete tasks belonging to this project
    await Task.deleteMany({ projectId: id });

    res.json({ message: 'Project and related tasks deleted' });
  } catch (err) {
    next(err);
  }
};

exports.getTasksForProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    // Validate project exists
    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const tasks = await Task.find({ projectId: id }).sort({ createdAt: -1 });
    res.json({ project, tasks });
  } catch (err) {
    next(err);
  }
};

exports.createTaskForProject = async (req, res, next) => {
  try {
    const { id } = req.params; // project id
    const { title, description, status } = req.body;

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (!title) return res.status(400).json({ message: 'Task title required' });

    const task = await Task.create({ title, description, status, projectId: id });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};
