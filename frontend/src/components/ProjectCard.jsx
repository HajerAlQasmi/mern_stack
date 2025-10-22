import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  return (
    <div className="card">
      <h3>{project.name}</h3>
      <p className="muted">{project.description}</p>
      <div className="card-footer">
        <Link to={`/projects/${project._id}`}>Open</Link>
        <small>Created: {new Date(project.createdAt).toLocaleDateString()}</small>
      </div>
    </div>
  );
}
