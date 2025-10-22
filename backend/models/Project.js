const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  }
}, {
  timestamps: true // createdAt, updatedAt
});

module.exports = mongoose.model('Project', ProjectSchema);
