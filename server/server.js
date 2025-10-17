// // // server/server.js
// // require('dotenv').config();
// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');

// // const Customer = require('./models/Customer');
// // const Loan = require('./models/Loan');
// // const FixedDeposit = require('./models/FixedDeposit');

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // Connect to MongoDB
// // const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/banking_db';
// // mongoose.connect(mongoURI, {
// //   useNewUrlParser: true,
// //   useUnifiedTopology: true,
// // })
// // .then(()=> console.log('Connected to MongoDB'))
// // .catch((err)=> console.error('MongoDB connection error', err));

// // /* -------------------------
// //    Customer routes
// //    ------------------------- */
// // // Register a new customer
// // app.post('/api/customers', async (req,res) => {
// //   try {
// //     const { name, age, email, phone, aadhaar, pan } = req.body;
// //     const customer = new Customer({ name, age, email, phone, aadhaar, pan });
// //     await customer.save();
// //     res.status(201).json(customer);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(400).json({ error: err.message });
// //   }
// // });

// // // Get all customers
// // app.get('/api/customers', async (req,res) => {
// //   try {
// //     const customers = await Customer.find().sort({ createdAt: -1 });
// //     res.json(customers);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // // Get single customer with loans and FDs
// // app.get('/api/customers/:id', async (req,res) => {
// //   try {
// //     const customer = await Customer.findById(req.params.id);
// //     if (!customer) return res.status(404).json({ error: 'Customer not found' });

// //     const loans = await Loan.find({ customer: customer._id }).sort({ createdAt: -1 });
// //     const fds = await FixedDeposit.find({ customer: customer._id }).sort({ createdAt: -1 });

// //     res.json({ customer, loans, fds });
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // /* -------------------------
// //    Loan routes
// //    ------------------------- */
// // // Apply for loan
// // app.post('/api/loans', async (req,res) => {
// //   try {
// //     const { customerId, loanType, amount, tenure, incomeDetails } = req.body;
// //     const loan = new Loan({
// //       customer: customerId,
// //       loanType,
// //       amount,
// //       tenure,
// //       incomeDetails,
// //       status: 'Pending'
// //     });
// //     await loan.save();
// //     res.status(201).json(loan);
// //   } catch (err) {
// //     res.status(400).json({ error: err.message });
// //   }
// // });

// // // Get all loans (for manager)
// // app.get('/api/loans', async (req,res) => {
// //   try {
// //     const loans = await Loan.find().populate('customer').sort({ createdAt: -1 });
// //     res.json(loans);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // // Approve a loan
// // app.put('/api/loans/:id/approve', async (req,res) => {
// //   try {
// //     const loan = await Loan.findByIdAndUpdate(req.params.id, { status: 'Approved' }, { new: true });
// //     if (!loan) return res.status(404).json({ error: 'Loan not found' });
// //     res.json(loan);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // // Reject a loan
// // app.put('/api/loans/:id/reject', async (req,res) => {
// //   try {
// //     const loan = await Loan.findByIdAndUpdate(req.params.id, { status: 'Rejected' }, { new: true });
// //     if (!loan) return res.status(404).json({ error: 'Loan not found' });
// //     res.json(loan);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });
// // /* -------------------------
// //    Fixed Deposit routes
// //    ------------------------- */
// // // Apply for FD
// // app.post('/api/fds', async (req,res) => {
// //     try {
// //       const { customerId, fdType, principal, tenureMonths, nominee } = req.body;
// //       const fd = new FixedDeposit({
// //         customer: customerId,
// //         fdType,
// //         principal,
// //         tenureMonths,
// //         nominee,
// //         status: 'Pending' // <-- added
// //       });
// //       await fd.save();
// //       res.status(201).json(fd);
// //     } catch (err) {
// //       res.status(400).json({ error: err.message });
// //     }
// //   });
  
// //   // Get FDs (for manager)
// //   app.get('/api/fds', async (req,res) => {
// //     try {
// //       const fds = await FixedDeposit.find().populate('customer').sort({ createdAt: -1 });
// //       res.json(fds);
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   });
  
// //   // Approve FD
// //   app.put('/api/fds/:id/approve', async (req,res) => {
// //     try {
// //       const fd = await FixedDeposit.findByIdAndUpdate(req.params.id, { status: 'Approved' }, { new: true });
// //       if (!fd) return res.status(404).json({ error: 'FD not found' });
// //       res.json(fd);
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   });
  
// //   // Reject FD
// //   app.put('/api/fds/:id/reject', async (req,res) => {
// //     try {
// //       const fd = await FixedDeposit.findByIdAndUpdate(req.params.id, { status: 'Rejected' }, { new: true });
// //       if (!fd) return res.status(404).json({ error: 'FD not found' });
// //       res.json(fd);
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   });
  
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, ()=> console.log(`Server started on port ${PORT}`));// server/server.js
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// // Models
// import Customer from "./models/Customer.js";
// import Loan from "./models/Loan.js";
// import FixedDeposit from "./models/FixedDeposit.js";
// import User from "./models/User.js";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

// // ---------------- DB Connection ----------------
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch(err => console.error("❌ MongoDB connection error:", err));

// // ---------------- Validators ----------------
// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// const phoneRegex = /^[6-9]\d{9}$/;
// const aadhaarRegex = /^\d{12}$/;
// const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

// // ---------------- Middleware ----------------
// function authMiddleware(req, res, next) {
//   const authHeader = req.headers.authorization;
//   if (!authHeader) return res.status(401).json({ error: "Missing Authorization header" });
//   const token = authHeader.split(" ")[1];
//   if (!token) return res.status(401).json({ error: "Missing token" });
//   try {
//     const payload = jwt.verify(token, JWT_SECRET);
//     req.user = payload; // { userId, role, customerId }
//     next();
//   } catch (err) {
//     return res.status(401).json({ error: "Invalid or expired token" });
//   }
// }

// function managerOnly(req, res, next) {
//   if (!req.user || req.user.role !== "manager") {
//     return res.status(403).json({ error: "Forbidden. Manager only." });
//   }
//   next();
// }

// // ---------------- AUTH ROUTES ----------------

// // Register customer
// app.post("/api/auth/register", async (req, res) => {
//   try {
//     const { name, age, email, phone, aadhaar, pan, password } = req.body;
//     if (!name || !age || !email || !phone || !aadhaar || !pan || !password) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }
//     if (!emailRegex.test(email)) return res.status(400).json({ error: "Invalid email" });
//     if (!phoneRegex.test(phone)) return res.status(400).json({ error: "Invalid phone" });
//     if (!aadhaarRegex.test(aadhaar)) return res.status(400).json({ error: "Invalid Aadhaar" });
//     if (!panRegex.test(pan)) return res.status(400).json({ error: "Invalid PAN" });
//     if (password.length < 6) return res.status(400).json({ error: "Password too short" });

//     const existsUser = await User.findOne({ email });
//     if (existsUser) return res.status(400).json({ error: "Email already registered" });

//     const customer = new Customer({ name, age, email, phone, aadhaar, pan });
//     await customer.save();

//     const passwordHash = await bcrypt.hash(password, 10);
//     const user = new User({ email, passwordHash, role: "customer", customer: customer._id });
//     await user.save();

//     const token = jwt.sign(
//       { userId: user._id, role: user.role, customerId: customer._id },
//       JWT_SECRET,
//       { expiresIn: "8h" }
//     );
//     res.status(201).json({ token, user: { id: user._id, role: user.role, email, customerId: customer._id } });
//   } catch (err) {
//     res.status(500).json({ error: "Server error while registering" });
//   }
// });

// // Register manager
// app.post("/api/auth/register-manager", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ error: "Missing fields" });
//     if (!emailRegex.test(email)) return res.status(400).json({ error: "Invalid email" });
//     if (password.length < 6) return res.status(400).json({ error: "Password too short" });

//     const existsUser = await User.findOne({ email });
//     if (existsUser) return res.status(400).json({ error: "Email already registered" });

//     const passwordHash = await bcrypt.hash(password, 10);
//     const user = new User({ email, passwordHash, role: "manager" });
//     await user.save();

//     const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: "8h" });
//     res.status(201).json({ token, user: { id: user._id, role: user.role, email } });
//   } catch (err) {
//     res.status(500).json({ error: "Server error while registering manager" });
//   }
// });

// // Login
// app.post("/api/auth/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ error: "Invalid credentials" });

//     const ok = await bcrypt.compare(password, user.passwordHash);
//     if (!ok) return res.status(400).json({ error: "Invalid credentials" });

//     const token = jwt.sign(
//       { userId: user._id, role: user.role, customerId: user.customer || null },
//       JWT_SECRET,
//       { expiresIn: "8h" }
//     );
//     res.json({ token, user: { id: user._id, role: user.role, email, customerId: user.customer } });
//   } catch (err) {
//     res.status(500).json({ error: "Server error during login" });
//   }
// });

// // Get current user
// app.get("/api/auth/me", authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.userId).select("-passwordHash");
//     if (!user) return res.status(404).json({ error: "User not found" });
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ---------------- CUSTOMERS ----------------
// app.get("/api/customers", async (req, res) => {
//   try {
//     const customers = await Customer.find().sort({ createdAt: -1 });
//     res.json(customers);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.get("/api/customers/:id", async (req, res) => {
//   try {
//     const customer = await Customer.findById(req.params.id);
//     if (!customer) return res.status(404).json({ error: "Customer not found" });
//     const loans = await Loan.find({ customer: customer._id });
//     const fds = await FixedDeposit.find({ customer: customer._id });
//     res.json({ customer, loans, fds });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- LOANS ----------------
// app.post("/api/loans", async (req, res) => {
//   try {
//     const loan = new Loan({ ...req.body, status: "Pending" });
//     await loan.save();
//     res.status(201).json(loan);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// app.get("/api/loans", async (req, res) => {
//   try {
//     const loans = await Loan.find().populate("customer").sort({ createdAt: -1 });
//     res.json(loans);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.put("/api/loans/:id/approve", authMiddleware, managerOnly, async (req, res) => {
//   try {
//     const loan = await Loan.findByIdAndUpdate(req.params.id, { status: "Approved" }, { new: true });
//     res.json(loan);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.put("/api/loans/:id/reject", authMiddleware, managerOnly, async (req, res) => {
//   try {
//     const loan = await Loan.findByIdAndUpdate(req.params.id, { status: "Rejected" }, { new: true });
//     res.json(loan);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- FIXED DEPOSITS ----------------
// app.post("/api/fds", async (req, res) => {
//   try {
//     const fd = new FixedDeposit({ ...req.body, status: "Pending" });
//     await fd.save();
//     res.status(201).json(fd);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// app.get("/api/fds", async (req, res) => {
//   try {
//     const fds = await FixedDeposit.find().populate("customer").sort({ createdAt: -1 });
//     res.json(fds);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.put("/api/fds/:id/approve", authMiddleware, managerOnly, async (req, res) => {
//   try {
//     const fd = await FixedDeposit.findByIdAndUpdate(req.params.id, { status: "Approved" }, { new: true });
//     res.json(fd);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.put("/api/fds/:id/reject", authMiddleware, managerOnly, async (req, res) => {
//   try {
//     const fd = await FixedDeposit.findByIdAndUpdate(req.params.id, { status: "Rejected" }, { new: true });
//     res.json(fd);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- START SERVER ----------------
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Models
import Customer from "./models/Customer.js";
import Loan from "./models/Loan.js";
import FixedDeposit from "./models/FixedDeposit.js";
import User from "./models/User.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

// ---------------- DB Connection ----------------
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ---------------- Validators ----------------
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[6-9]\d{9}$/;
const aadhaarRegex = /^\d{12}$/;
const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

// ---------------- Middleware ----------------
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Missing Authorization header" });
  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { userId, role, customerId }
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

function managerOnly(req, res, next) {
  if (!req.user || req.user.role !== "manager") {
    return res.status(403).json({ error: "Forbidden. Manager only." });
  }
  next();
}

// ---------------- AUTH ROUTES ----------------

// Register customer
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, age, email, phone, aadhaar, pan, password } = req.body;
    if (!name || !age || !email || !phone || !aadhaar || !pan || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    if (!emailRegex.test(email)) return res.status(400).json({ error: "Invalid email" });
    if (!phoneRegex.test(phone)) return res.status(400).json({ error: "Invalid phone" });
    if (!aadhaarRegex.test(aadhaar)) return res.status(400).json({ error: "Invalid Aadhaar" });
    if (!panRegex.test(pan)) return res.status(400).json({ error: "Invalid PAN" });
    if (password.length < 6) return res.status(400).json({ error: "Password too short" });

    const existsUser = await User.findOne({ email });
    if (existsUser) return res.status(400).json({ error: "Email already registered" });

    const customer = new Customer({ name, age, email, phone, aadhaar, pan });
    await customer.save();

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ email, passwordHash, role: "customer", customer: customer._id });
    await user.save();

    const token = jwt.sign(
      { userId: user._id, role: user.role, customerId: customer._id },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.status(201).json({ token, user: { id: user._id, role: user.role, email, customerId: customer._id } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while registering" });
  }
});

// Register manager
app.post("/api/auth/register-manager", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });
    if (!emailRegex.test(email)) return res.status(400).json({ error: "Invalid email" });
    if (password.length < 6) return res.status(400).json({ error: "Password too short" });

    const existsUser = await User.findOne({ email });
    if (existsUser) return res.status(400).json({ error: "Email already registered" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ email, passwordHash, role: "manager" });
    await user.save();

    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: "8h" });
    res.status(201).json({ token, user: { id: user._id, role: user.role, email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while registering manager" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { userId: user._id, role: user.role, customerId: user.customer || null },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ token, user: { id: user._id, role: user.role, email, customerId: user.customer } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during login" });
  }
});

// ---------------- CUSTOMERS ----------------

// Get all customers
app.get("/api/customers", authMiddleware, async (req, res) => {
  try {
    let customers;
    if (req.user.role === "manager") {
      customers = await Customer.find().sort({ createdAt: -1 });
    } else if (req.user.role === "customer") {
      const customer = await Customer.findById(req.user.customerId);
      customers = customer ? [customer] : [];
    } else {
      return res.status(403).json({ error: "Unauthorized" });
    }
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a specific customer
app.get("/api/customers/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.role === "customer" && req.user.customerId !== id) {
      return res.status(403).json({ error: "Forbidden. You can only access your own data." });
    }

    const customer = await Customer.findById(id);
    if (!customer) return res.status(404).json({ error: "Customer not found" });

    const loans = await Loan.find({ customer: customer._id }).sort({ createdAt: -1 });
    const fds = await FixedDeposit.find({ customer: customer._id }).sort({ createdAt: -1 });

    res.json({ customer, loans, fds });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ---------------- LOANS ----------------

// Apply loan
app.post("/api/loans", authMiddleware, async (req, res) => {
  try {
    const customerId = req.user.role === "customer" ? req.user.customerId : req.body.customerId;
    if (!customerId) return res.status(400).json({ error: "Customer is required" });

    const loan = new Loan({ ...req.body, customer: customerId, status: "Pending" });
    await loan.save();
    res.status(201).json(loan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get loans
app.get("/api/loans", authMiddleware, async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === "customer") filter.customer = req.user.customerId;

    const loans = await Loan.find(filter).populate("customer").sort({ createdAt: -1 });
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve/Reject loan
app.put("/api/loans/:id/approve", authMiddleware, managerOnly, async (req, res) => {
  try {
    const loan = await Loan.findByIdAndUpdate(req.params.id, { status: "Approved" }, { new: true });
    res.json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put("/api/loans/:id/reject", authMiddleware, managerOnly, async (req, res) => {
  try {
    const loan = await Loan.findByIdAndUpdate(req.params.id, { status: "Rejected" }, { new: true });
    res.json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- FIXED DEPOSITS ----------------

// Apply FD
app.post("/api/fds", authMiddleware, async (req, res) => {
  try {
    const customerId = req.user.role === "customer" ? req.user.customerId : req.body.customerId;
    if (!customerId) return res.status(400).json({ error: "Customer is required" });

    const fd = new FixedDeposit({ ...req.body, customer: customerId, status: "Pending" });
    await fd.save();
    res.status(201).json(fd);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get FDs
app.get("/api/fds", authMiddleware, async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === "customer") filter.customer = req.user.customerId;

    const fds = await FixedDeposit.find(filter).populate("customer").sort({ createdAt: -1 });
    res.json(fds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve/Reject FD
app.put("/api/fds/:id/approve", authMiddleware, managerOnly, async (req, res) => {
  try {
    const fd = await FixedDeposit.findByIdAndUpdate(req.params.id, { status: "Approved" }, { new: true });
    res.json(fd);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put("/api/fds/:id/reject", authMiddleware, managerOnly, async (req, res) => {
  try {
    const fd = await FixedDeposit.findByIdAndUpdate(req.params.id, { status: "Rejected" }, { new: true });
    res.json(fd);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- START SERVER ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
