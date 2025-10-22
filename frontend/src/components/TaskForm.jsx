import React, { useState } from 'react';
import api from '../api';

export default function TaskForm({ projectId, onCreated }) {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const res = await api.post(`/projects/${projectId}/tasks`, { title });
      onCreated(res.data);
      setTitle('');
    } catch (err) {
      console.error(err);
      alert('Could not create task');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="task-form">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New task title" />
      <button disabled={saving}>{saving ? 'Adding...' : 'Add Task'}</button>
    </form>
  );
}
