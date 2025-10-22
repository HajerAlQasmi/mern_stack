import React, { useState } from 'react';
import api from '../api';

export default function ProjectForm({ onCreated }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setSaving(true); setError(null);
    try {
      const res = await api.post('/projects', { name, description });
      onCreated(res.data);
      setName(''); setDescription('');
    } catch (err) {
      setError('Failed to create project');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="form">
      <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Project name" />
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" />
      <button type="submit" disabled={saving}>{saving ? 'Creating...' : 'Create'}</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
