// import React from 'react';
// import { NavLink } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
//       <div className="container">
//         <NavLink className="navbar-brand fw-bold" to="/">MyBank</NavLink>
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
//           <span className="navbar-toggler-icon"></span>
//         </button>
//         <div className="collapse navbar-collapse" id="nav">
//           <ul className="navbar-nav ms-auto">
//             <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/register">Register Customer</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/apply-loan">Loan Application</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/fd">Apply FD</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/customers">Customers</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/manager">Manager Dashboard</NavLink></li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// src/components/Navbar.js
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('customerId');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">MyBank</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/register">Register Customer</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/apply-loan">Apply for Loan</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/fd">Apply FD</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/customers">Customers</NavLink></li>

            {role === 'manager' && <li className="nav-item"><NavLink className="nav-link" to="/manager">Manager Dashboard</NavLink></li>}

            {!token && (
              <>
                <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/register-manager">Register Manager</NavLink></li>
              </>
            )}

            {token && (
              <li className="nav-item">
                <button className="btn btn-outline-secondary" onClick={logout}>Logout</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
