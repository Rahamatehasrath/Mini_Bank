import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="card card-hero p-4">
      <div className="row align-items-center">
        <div className="col-md-7">
          <h1 className="display-6">Welcome to MyBank</h1>
          <p className="small-muted">
            Secure banking for modern customers. Register, apply for loans, and open fixed deposits — all online.
          </p>
          <div className="mt-4">
            <Link className="btn btn-primary me-2" to="/register">Register Customer</Link>
            <Link className="btn btn-outline-primary me-2" to="/apply-loan">Apply for Loan</Link>
            <Link className="btn btn-outline-success" to="/fd">Apply for Fixed Deposit</Link>
          </div>
        </div>
        <div className="col-md-5 text-center">
          <img src="https://images.unsplash.com/photo-1600180758890-8b3bd7a8b27b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8ce4a5b1d5b1f0a6f73a5a5b0b8d6572" alt="bank" className="img-fluid rounded" />
        </div>
      </div>
    </div>
  );
};

export default Home;
