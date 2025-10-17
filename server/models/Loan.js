// server/models/Loan.js
const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  loanType: { type: String, required: true },
  amount: { type: Number, required: true },
  tenure: { type: Number, required: true }, // months or years depending on UI
  incomeDetails: { type: String },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('Loan', loanSchema);
