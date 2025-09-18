import React, { useState } from 'react';

export default function TaskItem({ task, onUpdate, onDelete, onStatus }){
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');

  const save = async ()=> {
    await onUpdate(task._id, { title, description });
    setEditing(false);
  };

  return (
    <div className="task">
      <div className="left">
        {editing ? (
          <>
            <input value={title} onChange={e=>setTitle(e.target.value)} />
            <input value={description} onChange={e=>setDescription(e.target.value)} />
          </>
        ) : (
          <>
            <strong>{task.title}</strong>
            <p>{task.description}</p>
          </>
        )}
        <div className="status">Status: {task.status}</div>
      </div>
      <div className="controls">
        {editing ? <button onClick={save}>Save</button> : <button onClick={()=>setEditing(true)}>Edit</button>}
        <button onClick={()=>onStatus(task._id, task.status==='completed' ? 'pending' : 'completed')}>{task.status==='completed' ? 'Mark Pending' : 'Mark Done'}</button>
        <button onClick={()=>onDelete(task._id)}>Delete</button>
      </div>
    </div>
  )
}
