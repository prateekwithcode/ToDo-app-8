import React, { useState } from 'react';

export default function SearchBar({ onSearch }){
  const [q, setQ] = useState('');
  const submit = (e)=>{ e.preventDefault(); onSearch(q); };
  return (
    <form onSubmit={submit} style={{ display:'flex', gap:8, marginBottom:12 }}>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tasks..." />
      <button type="submit">Search</button>
      <button type="button" onClick={()=>{ setQ(''); onSearch(''); }}>Reset</button>
    </form>
  )
}
