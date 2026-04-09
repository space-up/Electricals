const mongoose = require('mongoose');

const repairSchema = new mongoose.Schema({
  // Customer Information
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian phone number']
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    enum: ['Chandigarh', 'Mohali', 'Panchkula']
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true,
    maxlength: [500, 'Address cannot exceed 500 characters']
  },

  // Appliance Information
  appliance: {
    type: String,
    required: [true, 'Appliance type is required'],
    enum: ['Washing Machine', 'Microwave', 'Motor', 'Water Motor', 'Fan Motor', 'Fan / Cooler', 'Other Electrical Appliance']
  },
  brand: {
    type: String,
    trim: true,
    maxlength: [50, 'Brand cannot exceed 50 characters']
  },
  year: {
    type: String,
    trim: true,
    maxlength: [4, 'Year cannot exceed 4 characters']
  },
  warranty: {
    type: String,
    enum: ['No', 'Yes', 'Not sure'],
    default: 'No'
  },
  problem: {
    type: String,
    required: [true, 'Problem description is required'],
    trim: true,
    maxlength: [1000, 'Problem description cannot exceed 1000 characters']
  },

  // Photos
  photos: [{
    filename: String,
    path: String,
    mimetype: String,
    size: Number,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],

  // Status and Tracking
  status: {
    type: String,
    enum: ['pending', 'accepted', 'picked_up', 'at_centre', 'repairing', 'testing', 'delivered', 'declined'],
    default: 'pending'
  },
  statusHistory: [{
    status: {
      type: String,
      enum: ['pending', 'accepted', 'picked_up', 'at_centre', 'repairing', 'testing', 'delivered', 'declined']
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    note: String
  }],

  // Pricing
  estimatedCharge: {
    type: Number,
    min: [0, 'Estimated charge cannot be negative']
  },
  logisticsCharge: {
    type: Number,
    default: 300,
    min: [0, 'Logistics charge cannot be negative']
  },
  totalCharge: {
    type: Number,
    min: [0, 'Total charge cannot be negative']
  },

  // Repair Details
  repairable: {
    type: String,
    enum: ['Yes — definitely', 'Might be', 'Unlikely']
  },
  repairNote: {
    type: String,
    trim: true,
    maxlength: [500, 'Repair note cannot exceed 500 characters']
  },

  // Booking ID
  bookingId: {
    type: String,
    unique: true,
    required: true
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },

  // Estimated delivery
  estimatedDelivery: {
    type: Date
  }
});

// Update the updatedAt field before saving
repairSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Generate unique booking ID
repairSchema.pre('save', function(next) {
  if (this.isNew) {
    const randomNum = Math.floor(2000 + Math.random() * 8999);
    this.bookingId = `AEW-${randomNum}`;
  }
  next();
});

// Index for efficient queries
repairSchema.index({ phone: 1 });
repairSchema.index({ bookingId: 1 });
repairSchema.index({ status: 1 });
repairSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Repair', repairSchema);