import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SearchBar from './components/SearchBar';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function App(){
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = async (q='')=>{
    try{
      setLoading(true);
      const url = q ? `${API_BASE}/api/tasks/search?q=${encodeURIComponent(q)}` : `${API_BASE}/api/tasks`;
      const res = await axios.get(url);
      setTasks(res.data);
    }catch(err){
      setError(err.message || 'Error fetching tasks');
    }finally{ setLoading(false); }
  };

  useEffect(()=>{ fetchTasks(); }, []);

  const addTask = async (payload)=>{
    const res = await axios.post(`${API_BASE}/api/tasks`, payload);
    setTasks(prev=>[res.data, ...prev]);
  };

  const updateTask = async (id, updates)=>{
    const res = await axios.put(`${API_BASE}/api/tasks/${id}`, updates);
    setTasks(prev=>prev.map(t=>t._id===id?res.data:t));
  };

  const updateStatus = async (id, status)=>{
    const res = await axios.patch(`${API_BASE}/api/tasks/${id}/status`, { status });
    setTasks(prev=>prev.map(t=>t._id===id?res.data:t));
  };

  const deleteTask = async (id)=>{
    await axios.delete(`${API_BASE}/api/tasks/${id}`);
    setTasks(prev=>prev.filter(t=>t._id!==id));
  };

  return (
    <div className="container">
      <h1>To-Do App</h1>
      <TaskForm onAdd={addTask} />
      <SearchBar onSearch={fetchTasks} />
      {loading? <p>Loading...</p> : <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} onStatus={updateStatus} />}
      {error && <p className="error">{error}</p>}
    </div>
  )
}
