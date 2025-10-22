import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import TaskBoard from '../components/TaskBoard';
import TaskForm from '../components/TaskForm';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/projects/${id}/tasks`);
      setProject(res.data.project);
      setTasks(res.data.tasks);
    } catch (err) {
      // if project not found -> navigate back
      if (err.response && err.response.status === 404) {
        navigate('/');
      }
    } finally { setLoading(false); }
  }, [id, navigate]);

  useEffect(() => { fetch(); }, [fetch]);

  const addTaskLocal = t => setTasks(prev => [t, ...prev]);
  const updateTaskLocal = updated => setTasks(prev => prev.map(t => t._id === updated._id ? updated : t));
  const deleteTaskLocal = id => setTasks(prev => prev.filter(t => t._id !== id));

  if (loading) return <p>Loading...</p>;
  if (!project) return null;

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>{project.name}</h2>
        <small>Updated: {new Date(project.updatedAt).toLocaleString()}</small>
      </div>
      <p>{project.description}</p>

      <TaskForm projectId={id} onCreated={addTaskLocal} />

      <TaskBoard tasks={tasks} onUpdate={updateTaskLocal} onDelete={deleteTaskLocal} />
    </div>
  );
}
