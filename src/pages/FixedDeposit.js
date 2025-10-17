import React, { useState, useEffect } from 'react';

const fdRules = {
  'Regular FD': { description: 'Standard FD. Min amount ₹1,000. Tenure 6–120 months.', minAmount: 1000, minTenure: 6, maxTenure: 120 },
  'Senior Citizen FD': { description: 'Preferential interest for age >= 60. Min amount ₹1,000. Tenure 6–120 months.', minAmount: 1000, minTenure: 6, maxTenure: 120, requireAge: 60 },
  'Tax Saver FD': { description: 'Lock-in 60 months, tax benefits under section 80C. Min amount ₹1,000.', minAmount: 1000, minTenure: 60, maxTenure: 60 }
};

const FixedDeposit = () => {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    customerId: '',
    fdType: 'Regular FD',
    principal: '',
    tenureMonths: '',
    nominee: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('user'));
    setUser(loggedInUser);

    // Automatically set customerId if logged in as customer
    if (loggedInUser?.role === 'customer') {
      setForm(prev => ({ ...prev, customerId: loggedInUser.customerId }));
    } else {
      // Fetch customers list only for managers
      const token = localStorage.getItem('token');
      if (token) {
        fetch('http://localhost:5000/api/customers', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
          .then(r => r.json())
          .then(data => {
            if (Array.isArray(data) && data.length > 0) {
              // default selection empty
            }
          })
          .catch(console.error);
      }
    }
  }, []);

  const validate = () => {
    const e = {};
    if (!form.customerId) e.customerId = 'Choose registered customer';
    const rule = fdRules[form.fdType];
    const principal = Number(form.principal);
    const tenure = Number(form.tenureMonths);
    if (!principal || principal < rule.minAmount) e.principal = `Minimum ₹${rule.minAmount}`;
    if (!tenure || tenure < rule.minTenure || (rule.maxTenure && tenure > rule.maxTenure)) {
      e.tenureMonths = rule.minTenure === rule.maxTenure ? `Tenure must be exactly ${rule.minTenure} months` : `Tenure must be between ${rule.minTenure}-${rule.maxTenure} months`;
    }
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/fds', {
        method:'POST',
        headers:{ 
          'Content-Type':'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          customer: form.customerId,
          fdType: form.fdType,
          principal: Number(form.principal),
          tenureMonths: Number(form.tenureMonths),
          nominee: form.nominee
        })
      });
      if (!res.ok) {
        const data = await res.json();
        alert('Error: ' + (data.error || 'Could not apply'));
        return;
      }
      alert('Fixed Deposit applied successfully');
      setForm({
        customerId: user?.role === 'customer' ? user.customerId : '',
        fdType: 'Regular FD',
        principal: '',
        tenureMonths: '',
        nominee: ''
      });
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  const rule = fdRules[form.fdType];

  return (
    <div className="card p-4">
      <h3>Apply for Fixed Deposit</h3>
      <div className="mb-3 small-muted">{rule.description}</div>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Customer</label>
          <input
            type="text"
            className="form-control"
            value={user?.role === 'customer' ? user.customerId : form.customerId}
            readOnly={user?.role === 'customer'}
            onChange={e => setForm({ ...form, customerId: e.target.value })}
          />
          {errors.customerId && <div className="invalid-feedback d-block">{errors.customerId}</div>}
        </div>

        <div className="row">
          <div className="mb-3 col-md-4">
            <label className="form-label">FD Type</label>
            <select className="form-select" value={form.fdType} onChange={e=>setForm({...form, fdType: e.target.value})}>
              {Object.keys(fdRules).map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          <div className="mb-3 col-md-4">
            <label className="form-label">Principal (₹)</label>
            <input className={`form-control ${errors.principal?'is-invalid':''}`} value={form.principal} onChange={e=>setForm({...form, principal: e.target.value})}/>
            <div className="invalid-feedback">{errors.principal}</div>
          </div>
          <div className="mb-3 col-md-4">
            <label className="form-label">Tenure (months)</label>
            <input className={`form-control ${errors.tenureMonths?'is-invalid':''}`} value={form.tenureMonths} onChange={e=>setForm({...form, tenureMonths: e.target.value})}/>
            <div className="invalid-feedback">{errors.tenureMonths}</div>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Nominee (optional)</label>
          <input className="form-control" value={form.nominee} onChange={e=>setForm({...form, nominee: e.target.value})}/>
        </div>

        <button className="btn btn-success">Apply FD</button>
      </form>
    </div>
  );
};

export default FixedDeposit;


// src/pages/FixedDeposit.jsimport React, { useEffect, useState } from 'react';
// import React, { useEffect, useState } from "react";

// const fdRules = {
//   "Regular FD": { minAmount: 1000, minTenure: 6, maxTenure: 120, description: "Standard FD for all customers" },
//   "Senior Citizen FD": { minAmount: 1000, minTenure: 6, maxTenure: 120, description: "Higher interest for senior citizens (60+)" },
//   "Tax Saver FD": { minAmount: 1000, minTenure: 60, maxTenure: 60, description: "Lock-in 5 years with tax benefits" }
// };

// const FixedDeposit = () => {
//   const [customers, setCustomers] = useState([]);
//   const [form, setForm] = useState({ customerId: "", fdType: "Regular FD", principal: "", tenureMonths: "", nominee: "" });

//   useEffect(() => {
//     fetch("http://localhost:5000/api/customers")
//       .then(r => r.json())
//       .then(setCustomers)
//       .catch(() => setCustomers([]));
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const res = await fetch("http://localhost:5000/api/fds", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form)
//     });
//     if (res.ok) {
//       alert("FD applied successfully, waiting for manager approval");
//       setForm({ customerId: "", fdType: "Regular FD", principal: "", tenureMonths: "", nominee: "" });
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Apply Fixed Deposit</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Customer</label>
//           <select value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })}>
//             <option value="">--Select--</option>
//             {customers.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
//           </select>
//         </div>
//         <div>
//           <label>FD Type</label>
//           <select value={form.fdType} onChange={e => setForm({ ...form, fdType: e.target.value })}>
//             {Object.keys(fdRules).map(fd => <option key={fd}>{fd}</option>)}
//           </select>
//         </div>
//         <div>
//           <label>Principal</label>
//           <input type="number" value={form.principal} onChange={e => setForm({ ...form, principal: e.target.value })} />
//         </div>
//         <div>
//           <label>Tenure (months)</label>
//           <input type="number" value={form.tenureMonths} onChange={e => setForm({ ...form, tenureMonths: e.target.value })} />
//         </div>
//         <div>
//           <label>Nominee</label>
//           <input type="text" value={form.nominee} onChange={e => setForm({ ...form, nominee: e.target.value })} />
//         </div>
//         <button type="submit">Apply</button>
//       </form>
//     </div>
//   );
// };

// export default FixedDeposit;
