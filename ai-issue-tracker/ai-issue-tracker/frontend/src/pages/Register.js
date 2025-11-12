import React, { useState } from 'react';
import axios from 'axios';
export default function Register(){
  const [form,setForm] = useState({name:'',email:'',password:''});
  const handleRegister = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      alert('Registered - please login');
      window.location.href = '/';
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };
  return (
    <div style={{padding:20}}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} /><br/>
      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} /><br/>
      <input placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})} /><br/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
