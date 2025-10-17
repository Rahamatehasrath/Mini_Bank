// src/pages/ManagerRegister.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ManagerRegister = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'', confirmPassword:'' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!emailRegex.test(form.email)) e.email = 'Invalid email';
    if (!form.password || form.password.length < 6) e.password = 'Password min 6 chars';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      const res = await fetch('http://localhost:5000/api/auth/register-manager', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      const data = await res.json();
      if (!res.ok) {
        alert('Error: ' + (data.error || 'Registration failed'));
        return;
      }
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      alert('Manager registered & logged in');
      navigate('/manager');
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="card p-4">
      <h3>Register Manager</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className={`form-control ${errors.email?'is-invalid':''}`} value={form.email}
            onChange={e=>setForm({...form, email: e.target.value})} />
          <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className={`form-control ${errors.password?'is-invalid':''}`} value={form.password}
            onChange={e=>setForm({...form, password: e.target.value})} />
          <div className="invalid-feedback">{errors.password}</div>
        </div>
        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input type="password" className={`form-control ${errors.confirmPassword?'is-invalid':''}`} value={form.confirmPassword}
            onChange={e=>setForm({...form, confirmPassword: e.target.value})} />
          <div className="invalid-feedback">{errors.confirmPassword}</div>
        </div>
        <button className="btn btn-primary">Register Manager</button>
      </form>
    </div>
  );
};

export default ManagerRegister;
