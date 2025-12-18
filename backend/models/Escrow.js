const mongoose = require('mongoose');

const escrowSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['INITIATED', 'ESCROW_HOLD', 'DELIVERED', 'RELEASED', 'CANCELLED'],
    default: 'INITIATED'
  }
}, { timestamps: true });

module.exports = mongoose.model('Escrow', escrowSchema);
