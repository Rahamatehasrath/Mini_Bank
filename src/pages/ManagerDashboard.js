// // corrected ManagerDashboard.js
// import React, { useState, useEffect } from 'react';

// const ManagerDashboard = () => {
//   const [loans, setLoans] = useState([]);

//   const load = () => {
//     fetch('http://localhost:5000/api/loans')
//       .then(r => r.json())
//       .then(setLoans)
//       .catch(()=>setLoans([]));
//   };

//   useEffect(()=> load(), []);

//   const action = async (id, type) => {
//     const url = `http://localhost:5000/api/loans/${id}/${type}`;
//     try {
//       const res = await fetch(url, { method: 'PUT' });
//       if (!res.ok) {
//         const data = await res.json();
//         alert('Error: ' + (data.error || 'Action failed'));
//         return;
//       }
//       alert(`Loan ${type === 'approve' ? 'Approved' : 'Rejected'}`);
//       load();
//     } catch (err) {
//       console.error(err);
//       alert('Server error');
//     }
//   };

//   return (
//     <div className="card p-4">
//       <h3>Manager Dashboard - Loan Applications</h3>
//       <div className="table-responsive">
//         <table className="table table-hover">
//           <thead>
//             <tr>
//               <th>Applicant</th>
//               <th>Type</th>
//               <th>Amount</th>
//               <th>Tenure</th>
//               <th>Status</th>
//               <th>Applied At</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loans.length === 0 && (
//               <tr><td colSpan="7" className="text-center small-muted">No applications</td></tr>
//             )}
//             {loans.map(loan => (
//               <tr key={loan._id}>
//                 <td>{loan.customer ? loan.customer.name : '—' } <div className="small-muted">{loan.customer ? loan.customer.email : ''}</div></td>
//                 <td>{loan.loanType}</td>
//                 <td>₹ {loan.amount}</td>
//                 <td>{loan.tenure}</td>
//                 <td>
//                   {loan.status === 'Pending' && <span className="badge bg-warning text-dark">Pending</span>}
//                   {loan.status === 'Approved' && <span className="badge bg-success">Approved</span>}
//                   {loan.status === 'Rejected' && <span className="badge bg-danger">Rejected</span>}
//                 </td>
//                 <td>{new Date(loan.createdAt).toLocaleString()}</td>
//                 <td>
//                   <button className="btn btn-sm btn-success me-2" onClick={()=>action(loan._id,'approve')} disabled={loan.status!=='Pending'}>Approve</button>
//                   <button className="btn btn-sm btn-danger" onClick={()=>action(loan._id,'reject')} disabled={loan.status!=='Pending'}>Reject</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ManagerDashboard;
// src/pages/ManagerDashboard.js
import React, { useState, useEffect } from 'react';

const ManagerDashboard = () => {
  const [loans, setLoans] = useState([]);
  const [fds, setFds] = useState([]);
  const token = localStorage.getItem('token');

  const load = async () => {
    try {
      // Fetch loans
      const loansRes = await fetch('http://localhost:5000/api/loans', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const loansData = await loansRes.json();
      setLoans(Array.isArray(loansData) ? loansData : []);

      // Fetch FDs
      const fdsRes = await fetch('http://localhost:5000/api/fds', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const fdsData = await fdsRes.json();
      setFds(Array.isArray(fdsData) ? fdsData : []);
    } catch (err) {
      console.error(err);
      setLoans([]);
      setFds([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const action = async (id, type, entity) => {
    const url = `http://localhost:5000/api/${entity}/${id}/${type}`;
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (!res.ok) {
        const data = await res.json();
        alert('Error: ' + (data.error || 'Action failed'));
        return;
      }
      alert(`${entity === 'loans' ? 'Loan' : 'FD'} ${type === 'approve' ? 'Approved' : 'Rejected'}`);
      load();
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="card p-4">
      <h3>Manager Dashboard</h3>

      {/* Loan Applications */}
      <div className="table-responsive mb-4">
        <h5>Loan Applications</h5>
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Status</th>
              <th>Applied</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loans.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center small-muted">
                  No loans
                </td>
              </tr>
            )}
            {loans.map(loan => (
              <tr key={loan._id}>
                <td>
                  {loan.customer?.name || 'N/A'}
                  <div className="small-muted">{loan.customer?.email || 'N/A'}</div>
                </td>
                <td>{loan.loanType}</td>
                <td>₹{loan.amount}</td>
                <td>{loan.tenure}</td>
                <td>
                  {loan.status === 'Pending' ? (
                    <span className="badge bg-warning text-dark">Pending</span>
                  ) : loan.status === 'Approved' ? (
                    <span className="badge bg-success">Approved</span>
                  ) : (
                    <span className="badge bg-danger">Rejected</span>
                  )}
                </td>
                <td>{loan.createdAt ? new Date(loan.createdAt).toLocaleString() : 'N/A'}</td>
                <td>
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => action(loan._id, 'approve', 'loans')}
                    disabled={loan.status !== 'Pending'}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => action(loan._id, 'reject', 'loans')}
                    disabled={loan.status !== 'Pending'}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Fixed Deposits */}
      <div className="table-responsive">
        <h5>Fixed Deposits</h5>
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Type</th>
              <th>Principal</th>
              <th>Tenure</th>
              <th>Status</th>
              <th>Applied</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {fds.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center small-muted">
                  No FDs
                </td>
              </tr>
            )}
            {fds.map(fd => (
              <tr key={fd._id}>
                <td>
                  {fd.customer?.name || 'N/A'}
                  <div className="small-muted">{fd.customer?.email || 'N/A'}</div>
                </td>
                <td>{fd.fdType}</td>
                <td>₹{fd.principal}</td>
                <td>{fd.tenureMonths}</td>
                <td>
                  {fd.status === 'Pending' ? (
                    <span className="badge bg-warning text-dark">Pending</span>
                  ) : fd.status === 'Approved' ? (
                    <span className="badge bg-success">Approved</span>
                  ) : (
                    <span className="badge bg-danger">Rejected</span>
                  )}
                </td>
                <td>{fd.createdAt ? new Date(fd.createdAt).toLocaleString() : 'N/A'}</td>
                <td>
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => action(fd._id, 'approve', 'fds')}
                    disabled={fd.status !== 'Pending'}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => action(fd._id, 'reject', 'fds')}
                    disabled={fd.status !== 'Pending'}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagerDashboard;
