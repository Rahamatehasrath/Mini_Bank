// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Register = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name:'', age:'', email:'', phone:'', aadhaar:'', pan:''
//   });
//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const e = {};
//     if (!form.name) e.name = 'Name required';
//     if (!form.age || Number(form.age) <= 0) e.age = 'Enter valid age';
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
//     if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Phone should be 10 digits starting with 6-9';
//     if (!/^\d{12}$/.test(form.aadhaar)) e.aadhaar = 'Aadhaar must be 12 digits';
//     if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan)) e.pan = 'PAN must be like AAAAA9999A';
//     return e;
//   };

//   const handleSubmit = async (ev) => {
//     ev.preventDefault();
//     const e = validate();
//     setErrors(e);
//     if (Object.keys(e).length) return;

//     try {
//       const res = await fetch('http://localhost:5000/api/customers', {
//         method:'POST',
//         headers:{ 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           name: form.name,
//           age: Number(form.age),
//           email: form.email,
//           phone: form.phone,
//           aadhaar: form.aadhaar,
//           pan: form.pan
//         })
//       });
//       if (!res.ok) {
//         const data = await res.json();
//         alert('Error: ' + (data.error || 'Could not register'));
//         return;
//       }
//       const data = await res.json();
//       alert('Customer registered successfully');
//       navigate('/customers');
//     } catch (err) {
//       console.error(err);
//       alert('Server error');
//     }
//   };

//   return (
//     <div className="card p-4">
//       <h3>Register Customer</h3>
//       <form onSubmit={handleSubmit} noValidate>
//         <div className="row">
//           <div className="mb-3 col-md-6">
//             <label className="form-label">Name</label>
//             <input className={`form-control ${errors.name?'is-invalid':''}`} value={form.name}
//               onChange={e=>setForm({...form,name:e.target.value})} />
//             <div className="invalid-feedback">{errors.name}</div>
//           </div>
//           <div className="mb-3 col-md-2">
//             <label className="form-label">Age</label>
//             <input type="number" className={`form-control ${errors.age?'is-invalid':''}`} value={form.age}
//               onChange={e=>setForm({...form,age:e.target.value})} />
//             <div className="invalid-feedback">{errors.age}</div>
//           </div>
//           <div className="mb-3 col-md-4">
//             <label className="form-label">Phone</label>
//             <input className={`form-control ${errors.phone?'is-invalid':''}`} value={form.phone}
//               onChange={e=>setForm({...form,phone:e.target.value})} />
//             <div className="invalid-feedback">{errors.phone}</div>
//           </div>
//         </div>

//         <div className="row">
//           <div className="mb-3 col-md-6">
//             <label className="form-label">Email</label>
//             <input className={`form-control ${errors.email?'is-invalid':''}`} value={form.email}
//               onChange={e=>setForm({...form,email:e.target.value})} />
//             <div className="invalid-feedback">{errors.email}</div>
//           </div>
//           <div className="mb-3 col-md-3">
//             <label className="form-label">Aadhaar</label>
//             <input className={`form-control ${errors.aadhaar?'is-invalid':''}`} value={form.aadhaar}
//               onChange={e=>setForm({...form,aadhaar:e.target.value})} />
//             <div className="invalid-feedback">{errors.aadhaar}</div>
//           </div>
//           <div className="mb-3 col-md-3">
//             <label className="form-label">PAN</label>
//             <input className={`form-control ${errors.pan?'is-invalid':''}`} value={form.pan}
//               onChange={e=>setForm({...form,pan:e.target.value.toUpperCase()})} />
//             <div className="invalid-feedback">{errors.pan}</div>
//           </div>
//         </div>

//         <button className="btn btn-primary">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;
// src/pages/Register.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[6-9]\d{9}$/;
const aadhaarRegex = /^\d{12}$/;
const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name:'', age:'', email:'', phone:'', aadhaar:'', pan:'', password:'', confirmPassword:''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Name required';
    if (!form.age || Number(form.age) <= 0) e.age = 'Enter valid age';
    if (!emailRegex.test(form.email)) e.email = 'Invalid email';
    if (!phoneRegex.test(form.phone)) e.phone = 'Phone should be 10 digits starting 6-9';
    if (!aadhaarRegex.test(form.aadhaar)) e.aadhaar = 'Aadhaar must be 12 digits';
    if (!panRegex.test(form.pan)) e.pan = 'PAN must be like AAAAA9999A';
    if (!form.password || form.password.length < 6) e.password = 'Password min 6 chars';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: form.name,
          age: Number(form.age),
          email: form.email,
          phone: form.phone,
          aadhaar: form.aadhaar,
          pan: form.pan,
          password: form.password
        })
      });
      const data = await res.json();
      if (!res.ok) {
        alert('Error: ' + (data.error || 'Registration failed'));
        return;
      }
      // store token and redirect to customers list
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      localStorage.setItem('customerId', data.user.customerId);
      alert('Registered & logged in');
      navigate('/customers');
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="card p-4">
      <h3>Register Customer</h3>
      <form onSubmit={handleSubmit} noValidate>
        <div className="row">
          <div className="mb-3 col-md-6">
            <label className="form-label">Name</label>
            <input className={`form-control ${errors.name?'is-invalid':''}`} value={form.name}
              onChange={e=>setForm({...form, name: e.target.value})} />
            <div className="invalid-feedback">{errors.name}</div>
          </div>
          <div className="mb-3 col-md-2">
            <label className="form-label">Age</label>
            <input type="number" className={`form-control ${errors.age?'is-invalid':''}`} value={form.age}
              onChange={e=>setForm({...form, age: e.target.value})} />
            <div className="invalid-feedback">{errors.age}</div>
          </div>
          <div className="mb-3 col-md-4">
            <label className="form-label">Phone</label>
            <input className={`form-control ${errors.phone?'is-invalid':''}`} value={form.phone}
              onChange={e=>setForm({...form, phone: e.target.value})} />
            <div className="invalid-feedback">{errors.phone}</div>
          </div>
        </div>

        <div className="row">
          <div className="mb-3 col-md-6">
            <label className="form-label">Email</label>
            <input className={`form-control ${errors.email?'is-invalid':''}`} value={form.email}
              onChange={e=>setForm({...form, email: e.target.value})} />
            <div className="invalid-feedback">{errors.email}</div>
          </div>
          <div className="mb-3 col-md-3">
            <label className="form-label">Aadhaar</label>
            <input className={`form-control ${errors.aadhaar?'is-invalid':''}`} value={form.aadhaar}
              onChange={e=>setForm({...form, aadhaar: e.target.value})} />
            <div className="invalid-feedback">{errors.aadhaar}</div>
          </div>
          <div className="mb-3 col-md-3">
            <label className="form-label">PAN</label>
            <input className={`form-control ${errors.pan?'is-invalid':''}`} value={form.pan}
              onChange={e=>setForm({...form, pan: e.target.value.toUpperCase()})} />
            <div className="invalid-feedback">{errors.pan}</div>
          </div>
        </div>

        <div className="row">
          <div className="mb-3 col-md-6">
            <label className="form-label">Password</label>
            <input type="password" className={`form-control ${errors.password?'is-invalid':''}`}
              value={form.password} onChange={e=>setForm({...form, password: e.target.value})} />
            <div className="invalid-feedback">{errors.password}</div>
          </div>
          <div className="mb-3 col-md-6">
            <label className="form-label">Confirm Password</label>
            <input type="password" className={`form-control ${errors.confirmPassword?'is-invalid':''}`}
              value={form.confirmPassword} onChange={e=>setForm({...form, confirmPassword: e.target.value})} />
            <div className="invalid-feedback">{errors.confirmPassword}</div>
          </div>
        </div>

        <button className="btn btn-primary">Register & Login</button>
      </form>
    </div>
  );
};

export default Register;
