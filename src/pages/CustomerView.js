// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';

// const CustomerView = () => {
//   const { id } = useParams();
//   const [data, setData] = useState({ customer: null, loans: [], fds: [] });

//   useEffect(()=> {
//     fetch(`http://localhost:5000/api/customers/${id}`)
//       .then(r => r.json())
//       .then(setData)
//       .catch(()=>setData({ customer:null, loans:[], fds:[] }));
//   }, [id]);

//   if (!data.customer) return <div className="card p-4">Loading...</div>;

//   return (
//     <div className="card p-4">
//       <h3>Customer: {data.customer.name}</h3>
//       <p><strong>Email:</strong> {data.customer.email} &nbsp; <strong>Phone:</strong> {data.customer.phone}</p>
//       <p><strong>Aadhaar:</strong> {data.customer.aadhaar} &nbsp; <strong>PAN:</strong> {data.customer.pan}</p>

//       <hr/>
//       <h5>Loans</h5>
//       <div className="table-responsive">
//         <table className="table">
//           <thead><tr><th>Type</th><th>Amount</th><th>Tenure</th><th>Status</th><th>Applied</th></tr></thead>
//           <tbody>
//             {data.loans.length === 0 && <tr><td colSpan="5" className="small-muted">No loans</td></tr>}
//             {data.loans.map(l => (
//               <tr key={l._id}>
//                 <td>{l.loanType}</td>
//                 <td>₹ {l.amount}</td>
//                 <td>{l.tenure}</td>
//                 <td>
//                   {l.status === 'Pending' && <span className="badge bg-warning text-dark">Pending</span>}
//                   {l.status === 'Approved' && <span className="badge bg-success">Approved</span>}
//                   {l.status === 'Rejected' && <span className="badge bg-danger">Rejected</span>}
//                 </td>
//                 <td>{new Date(l.createdAt).toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <hr/>
//       <h5>Fixed Deposits</h5>
//       <div className="table-responsive">
//         <table className="table">
//           <thead><tr><th>Type</th><th>Principal</th><th>Tenure (months)</th><th>Applied</th></tr></thead>
//           <tbody>
//             {data.fds.length === 0 && <tr><td colSpan="4" className="small-muted">No fixed deposits</td></tr>}
//             {data.fds.map(fd => (
//               <tr key={fd._id}>
//                 <td>{fd.fdType}</td>
//                 <td>₹ {fd.principal}</td>
//                 <td>{fd.tenureMonths}</td>
//                 <td>{new Date(fd.createdAt).toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default CustomerView;
// src/pages/CustomerView.js (your existing file — include status)import React, { useEffect, useState } from "react";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";


const CustomerView = () => {
  const { id } = useParams();
  const [data, setData] = useState({ customer: null, loans: [], fds: [] });
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Not logged in");
      return;
    }

    fetch(`http://localhost:5000/api/customers/${id}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` // Important: send JWT
      }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch customer data");
        return res.json();
      })
      .then(setData)
      .catch(err => setError(err.message));
  }, [id]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!data.customer) return <div className="card p-4">Loading...</div>;

  return (
    <div className="card p-4">
      <h3>Customer: {data.customer.name}</h3>
      <p>
        <strong>Email:</strong> {data.customer.email} &nbsp; 
        <strong>Phone:</strong> {data.customer.phone}
      </p>
      <p>
        <strong>Aadhaar:</strong> {data.customer.aadhaar} &nbsp; 
        <strong>PAN:</strong> {data.customer.pan}
      </p>

      <hr />
      <h5>Loans</h5>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Status</th>
              <th>Applied</th>
            </tr>
          </thead>
          <tbody>
            {data.loans.length === 0 && (
              <tr>
                <td colSpan="5" className="small-muted">No loans</td>
              </tr>
            )}
            {data.loans.map(l => (
              <tr key={l._id}>
                <td>{l.loanType}</td>
                <td>₹ {l.amount}</td>
                <td>{l.tenure}</td>
                <td>
                  {l.status === "Pending" && <span className="badge bg-warning text-dark">Pending</span>}
                  {l.status === "Approved" && <span className="badge bg-success">Approved</span>}
                  {l.status === "Rejected" && <span className="badge bg-danger">Rejected</span>}
                </td>
                <td>{new Date(l.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <hr />
      <h5>Fixed Deposits</h5>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Principal</th>
              <th>Tenure (months)</th>
              <th>Status</th>
              <th>Applied</th>
            </tr>
          </thead>
          <tbody>
            {data.fds.length === 0 && (
              <tr>
                <td colSpan="5" className="small-muted">No fixed deposits</td>
              </tr>
            )}
            {data.fds.map(fd => (
              <tr key={fd._id}>
                <td>{fd.fdType}</td>
                <td>₹ {fd.principal}</td>
                <td>{fd.tenureMonths}</td>
                <td>
                  {fd.status === "Pending" && <span className="badge bg-warning text-dark">Pending</span>}
                  {fd.status === "Approved" && <span className="badge bg-success">Approved</span>}
                  {fd.status === "Rejected" && <span className="badge bg-danger">Rejected</span>}
                </td>
                <td>{new Date(fd.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerView;
