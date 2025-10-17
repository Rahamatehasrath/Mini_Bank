// server/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['customer', 'manager'], required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' } // only for customer role
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
