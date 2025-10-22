import React, { useEffect, useState, useCallback } from 'react';
import api from '../api';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
    } catch (err) {
      setError('Failed to load projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const onCreate = newProj => {
    setProjects(prev => [newProj, ...prev]);
    setShowForm(false);
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>All Projects</h2>
        <button onClick={() => setShowForm(s => !s)}>{showForm ? 'Close' : 'New Project'}</button>
      </div>

      {showForm && <ProjectForm onCreated={onCreate} />}

      {loading ? <p>Loading...</p> : error ? <p>{error}</p> : (
        <div className="grid">
          {projects.map(p => <ProjectCard key={p._id} project={p} onDeleted={() => setProjects(prev => prev.filter(x => x._id !== p._1))} />)}
        </div>
      )}
    </div>
  );
}
