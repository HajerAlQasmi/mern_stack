import React from 'react';
import api from '../api';

const statuses = ['To Do', 'In Progress', 'Done'];

export default function TaskBoard({ tasks, onUpdate, onDelete }) {
  const changeStatus = async (task, status) => {
    if (task.status === status) return;
    try {
      const res = await api.put(`/tasks/${task._id}`, { status });
      onUpdate(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const remove = async (taskId) => {
    if (!confirm('Delete task?')) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      onDelete(taskId);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="kanban">
      {statuses.map(status => (
        <div key={status} className="column">
          <h4>{status}</h4>
          <div>
            {tasks.filter(t => t.status === status).map(task => (
              <div key={task._id} className="task-card">
                <div style={{display:'flex', justifyContent:'space-between'}}>
                  <strong>{task.title}</strong>
                  <div>
                    <select value={task.status} onChange={e => changeStatus(task, e.target.value)}>
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <button onClick={() => remove(task._id)}>🗑</button>
                  </div>
                </div>
                <small className="muted">Created: {new Date(task.createdAt).toLocaleString()}</small>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
