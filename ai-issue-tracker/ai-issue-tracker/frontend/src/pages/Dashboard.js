import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard(){
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({ title:'', description:'', priority:'Medium' });
  const token = localStorage.getItem('token');

  const fetchIssues = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/issues', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIssues(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const createIssue = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/issues', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIssues(prev => [res.data, ...prev]);
    } catch (err) {
      alert(err.response?.data?.error || 'Create failed');
    }
  };

  useEffect(()=>{ fetchIssues(); }, []);

  return (
    <div style={{padding:20}}>
      <h2>Dashboard</h2>
      <div>
        <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})} /><br/>
        <textarea placeholder="Description" rows={4} onChange={e=>setForm({...form,description:e.target.value})} /><br/>
        <select onChange={e=>setForm({...form,priority:e.target.value})}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select><br/>
        <button onClick={createIssue}>Create Issue</button>
      </div>

      <hr/>
      <h3>Issues</h3>
      <ul>
        {issues.map(i=>(
          <li key={i._id} style={{marginBottom:12, padding:8, border:'1px solid #ddd'}}>
            <strong>{i.title}</strong> - {i.priority}<br/>
            <div>{i.description}</div>
            {i.aiSuggestion && <div style={{marginTop:8, color:'#0b5'}}>💡 AI: {i.aiSuggestion}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
