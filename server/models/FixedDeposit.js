// server/models/FixedDeposit.js
const mongoose = require('mongoose');

const fdSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  fdType: { type: String, required: true },
  principal: { type: Number, required: true },
  tenureMonths: { type: Number, required: true },
  nominee: { type: String },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('FixedDeposit', fdSchema);
