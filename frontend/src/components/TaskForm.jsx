import React, { useState } from 'react';

export default function TaskForm({ onAdd }){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const submit = async (e)=>{
    e.preventDefault();
    if(!title) return alert('Title required');
    await onAdd({ title, description });
    setTitle(''); setDescription('');
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" />
      <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (optional)" />
      <button type="submit">Add</button>
    </form>
  )
}
