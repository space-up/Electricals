const mongoose = require('mongoose');

const productNotifySchema = new mongoose.Schema({
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian phone number']
  },
  notified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient queries
productNotifySchema.index({ phone: 1 });
productNotifySchema.index({ createdAt: -1 });

module.exports = mongoose.model('ProductNotify', productNotifySchema);