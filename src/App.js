import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ManagerRegister from './pages/ManagerRegister';

import LoanApplication from './pages/LoanApplication';
import ManagerDashboard from './pages/ManagerDashboard';
import CustomerList from './pages/CustomerList';
import CustomerView from './pages/CustomerView';
import FixedDeposit from './pages/FixedDeposit';

function App() {
  return (
    <>
      <Navbar />
      <div className="container container-card">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/apply-loan" element={<LoanApplication />} />
          <Route path="/fd" element={<FixedDeposit />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register-manager" element={<ManagerRegister />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customers/:id" element={<CustomerView />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
