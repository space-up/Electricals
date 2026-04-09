const express = require('express');
const { body, validationResult } = require('express-validator');
const ProductNotify = require('../models/ProductNotify');

const router = express.Router();

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// @route   POST /api/products/notify
// @desc    Add phone number to product notification list
// @access  Public
router.post('/notify', [
  body('phone').matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid 10-digit Indian phone number'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { phone } = req.body;

    // Check if phone already exists
    const existing = await ProductNotify.findOne({ phone });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'This phone number is already registered for notifications'
      });
    }

    // Create new notification entry
    const notifyEntry = new ProductNotify({ phone });
    await notifyEntry.save();

    res.status(201).json({
      success: true,
      message: 'Successfully registered for product launch notifications!'
    });
  } catch (error) {
    console.error('Error registering for notifications:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to register for notifications'
    });
  }
});

// @route   GET /api/products/notify/count
// @desc    Get count of registered users (for admin)
// @access  Private (would need auth in production)
router.get('/notify/count', async (req, res) => {
  try {
    const count = await ProductNotify.countDocuments();
    res.json({
      success: true,
      data: { count }
    });
  } catch (error) {
    console.error('Error getting notification count:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get notification count'
    });
  }
});

// @route   GET /api/products/notify
// @desc    Get all notification entries (for admin)
// @access  Private (would need auth in production)
router.get('/notify', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const entries = await ProductNotify.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await ProductNotify.countDocuments();

    res.json({
      success: true,
      data: {
        entries,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Error fetching notification entries:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notification entries'
    });
  }
});

module.exports = router;