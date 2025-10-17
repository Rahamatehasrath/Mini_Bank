// import React, { useState, useEffect } from 'react';

// const LoanApplication = () => {
//   const [customers, setCustomers] = useState([]);
//   const [form, setForm] = useState({
//     customerId: '', loanType: 'Personal', amount:'', tenure:'', incomeDetails:''
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(()=> {
//     fetch('http://localhost:5000/api/customers').then(r=>r.json()).then(setCustomers).catch(()=>setCustomers([]));
//   }, []);

//   const validate = () => {
//     const e = {};
//     if (!form.customerId) e.customerId = 'Choose registered customer';
//     if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter valid amount';
//     if (!form.tenure || Number(form.tenure) <= 0) e.tenure = 'Enter tenure in months';
//     return e;
//   };

//   const submit = async (ev) => {
//     ev.preventDefault();
//     const e = validate();
//     setErrors(e);
//     if (Object.keys(e).length) return;

//     try {
//       const res = await fetch('http://localhost:5000/api/loans', {
//         method:'POST',
//         headers:{ 'Content-Type':'application/json' },
//         body: JSON.stringify({
//           customerId: form.customerId,
//           loanType: form.loanType,
//           amount: Number(form.amount),
//           tenure: Number(form.tenure),
//           incomeDetails: form.incomeDetails
//         })
//       });
//       if (!res.ok) {
//         const data = await res.json();
//         alert('Error: ' + (data.error || 'Could not apply'));
//         return;
//       }
//       alert('Loan Applied Successfully');
//       setForm({ customerId:'', loanType:'Personal', amount:'', tenure:'', incomeDetails:'' });
//     } catch (err) {
//       console.error(err);
//       alert('Server error');
//     }
//   };

//   return (
//     <div className="card p-4">
//       <h3>Apply for Loan</h3>
//       <form onSubmit={submit}>
//         <div className="mb-3">
//           <label className="form-label">Customer</label>
//           <select className={`form-select ${errors.customerId?'is-invalid':''}`} value={form.customerId}
//             onChange={e=>setForm({...form, customerId: e.target.value })}>
//             <option value="">-- Select registered customer --</option>
//             {customers.map(c => <option key={c._id} value={c._id}>{c.name} — {c.email}</option>)}
//           </select>
//           <div className="invalid-feedback">{errors.customerId}</div>
//         </div>

//         <div className="row">
//           <div className="mb-3 col-md-4">
//             <label className="form-label">Loan Type</label>
//             <select className="form-select" value={form.loanType}
//               onChange={e=>setForm({...form, loanType: e.target.value})}>
//               <option>Personal</option>
//               <option>Home</option>
//               <option>Auto</option>
//               <option>Education</option>
//             </select>
//           </div>
//           <div className="mb-3 col-md-4">
//             <label className="form-label">Amount</label>
//             <input className={`form-control ${errors.amount?'is-invalid':''}`} value={form.amount}
//               onChange={e=>setForm({...form, amount: e.target.value})} />
//             <div className="invalid-feedback">{errors.amount}</div>
//           </div>
//           <div className="mb-3 col-md-4">
//             <label className="form-label">Tenure (months)</label>
//             <input className={`form-control ${errors.tenure?'is-invalid':''}`} value={form.tenure}
//               onChange={e=>setForm({...form, tenure: e.target.value})} />
//             <div className="invalid-feedback">{errors.tenure}</div>
//           </div>
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Income / Additional details</label>
//           <textarea className="form-control" value={form.incomeDetails} onChange={e=>setForm({...form, incomeDetails: e.target.value})} />
//         </div>

//         <button className="btn btn-primary">Apply</button>
//       </form>

//       <hr className="my-4" />
//       <p className="small-muted">Note: After applying, the manager will review applications on Manager Dashboard.</p>
//     </div>
//   );
// };

// export default LoanApplication;
import React, { useState, useEffect } from 'react';

const LoanApplication = () => {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    customerId: '',  // will be filled from logged-in user
    loanType: 'Personal',
    amount: '',
    tenure: '',
    incomeDetails: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('user'));
    setUser(loggedInUser);

    if (loggedInUser?.role === 'customer') {
      setForm(prev => ({ ...prev, customerId: loggedInUser.customerId }));
    }
  }, []);

  const validate = () => {
    const e = {};
    if (!form.customerId) e.customerId = 'Choose registered customer';
    if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter valid amount';
    if (!form.tenure || Number(form.tenure) <= 0) e.tenure = 'Enter tenure in months';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/loans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          customer: form.customerId,
          loanType: form.loanType,
          amount: Number(form.amount),
          tenure: Number(form.tenure),
          incomeDetails: form.incomeDetails
        })
      });

      if (!res.ok) {
        const data = await res.json();
        alert('Error: ' + (data.error || 'Could not apply'));
        return;
      }

      alert('Loan Applied Successfully');
      setForm({
        customerId: user?.role === 'customer' ? user.customerId : '',
        loanType: 'Personal',
        amount: '',
        tenure: '',
        incomeDetails: ''
      });
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="card p-4">
      <h3>Apply for Loan</h3>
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
            <label className="form-label">Loan Type</label>
            <select
              className="form-select"
              value={form.loanType}
              onChange={e => setForm({ ...form, loanType: e.target.value })}
            >
              <option>Personal</option>
              <option>Home</option>
              <option>Auto</option>
              <option>Education</option>
            </select>
          </div>
          <div className="mb-3 col-md-4">
            <label className="form-label">Amount</label>
            <input
              className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
            />
            <div className="invalid-feedback">{errors.amount}</div>
          </div>
          <div className="mb-3 col-md-4">
            <label className="form-label">Tenure (months)</label>
            <input
              className={`form-control ${errors.tenure ? 'is-invalid' : ''}`}
              value={form.tenure}
              onChange={e => setForm({ ...form, tenure: e.target.value })}
            />
            <div className="invalid-feedback">{errors.tenure}</div>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Income / Additional details</label>
          <textarea
            className="form-control"
            value={form.incomeDetails}
            onChange={e => setForm({ ...form, incomeDetails: e.target.value })}
          />
        </div>

        <button className="btn btn-primary">Apply</button>
      </form>
      <hr className="my-4" />
      <p className="small-muted">Note: Manager will review applications on Manager Dashboard.</p>
    </div>
  );
};

export default LoanApplication;
