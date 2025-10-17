// server/models/Customer.js
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0 },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  aadhaar: { type: String, required: true, unique: true },
  pan: { type: String, required: true, unique: true },
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
