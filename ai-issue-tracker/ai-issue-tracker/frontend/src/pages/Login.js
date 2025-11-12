import React, { useState } from 'react';
import axios from 'axios';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      alert(err.response?.data?.error || 'Login failed');
    }
  };
  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} /><br/>
      <input placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})} /><br/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
