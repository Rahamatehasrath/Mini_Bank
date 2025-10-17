// src/pages/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState(null);

  const submit = async (ev) => {
    ev.preventDefault();
    setError(null);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      // Save token and role
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      if (data.user.customerId) localStorage.setItem('customerId', data.user.customerId);
      alert('Logged in');
      if (data.user.role === 'manager') navigate('/manager');
      else if (data.user.role === 'customer') navigate('/customers/' + data.user.customerId);
      else navigate('/');
    } catch (err) {
      console.error(err);
      setError('Server error');
    }
  };

  return (
    <div className="card p-4">
      <h3>Login</h3>
      <form onSubmit={submit}>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} />
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
};

export default Login;
