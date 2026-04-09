const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const Repair = require('../models/Repair');
const { uploadMultiple, handleUploadError } = require('../middleware/upload');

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

// @route   POST /api/repairs
// @desc    Create a new repair request
// @access  Public
router.post('/', [
  uploadMultiple,
  handleUploadError,
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be less than 100 characters'),
  body('phone').matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid 10-digit Indian phone number'),
  body('city').isIn(['Chandigarh', 'Mohali', 'Panchkula']).withMessage('City must be Chandigarh, Mohali, or Panchkula'),
  body('address').trim().isLength({ min: 1, max: 500 }).withMessage('Address is required and must be less than 500 characters'),
  body('appliance').isIn(['Washing Machine', 'Microwave', 'Motor', 'Water Motor', 'Fan Motor', 'Fan / Cooler', 'Other Electrical Appliance']).withMessage('Invalid appliance type'),
  body('brand').optional().trim().isLength({ max: 50 }).withMessage('Brand must be less than 50 characters'),
  body('year').optional().trim().isLength({ max: 4 }).withMessage('Year must be less than 4 characters'),
  body('warranty').optional().isIn(['No', 'Yes', 'Not sure']).withMessage('Warranty must be No, Yes, or Not sure'),
  body('problem').trim().isLength({ min: 1, max: 1000 }).withMessage('Problem description is required and must be less than 1000 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const repairData = {
      name: req.body.name,
      phone: req.body.phone,
      city: req.body.city,
      address: req.body.address,
      appliance: req.body.appliance,
      brand: req.body.brand,
      year: req.body.year,
      warranty: req.body.warranty || 'No',
      problem: req.body.problem,
      logisticsCharge: 300, // Fixed logistics charge
    };

    // Handle uploaded photos
    if (req.files && req.files.length > 0) {
      repairData.photos = req.files.map(file => ({
        filename: file.filename,
        path: file.path,
        mimetype: file.mimetype,
        size: file.size
      }));
    }

    const repair = new Repair(repairData);
    await repair.save();

    res.status(201).json({
      success: true,
      message: 'Repair request submitted successfully',
      data: {
        bookingId: repair.bookingId,
        id: repair._id
      }
    });
  } catch (error) {
    console.error('Error creating repair request:', error);

    // Handle duplicate booking ID (very rare but possible)
    if (error.code === 11000 && error.keyPattern && error.keyPattern.bookingId) {
      return res.status(409).json({
        success: false,
        message: 'Booking ID conflict. Please try again.'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create repair request'
    });
  }
});

// @route   GET /api/repairs/:id
// @desc    Get repair by ID or booking ID
// @access  Public
router.get('/:id', [
  param('id').isLength({ min: 1 }).withMessage('ID is required'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;

    // Try to find by booking ID first, then by MongoDB _id
    let repair = await Repair.findOne({ bookingId: id });

    if (!repair) {
      // Check if it's a valid MongoDB ObjectId
      if (/^[0-9a-fA-F]{24}$/.test(id)) {
        repair = await Repair.findById(id);
      }
    }

    if (!repair) {
      return res.status(404).json({
        success: false,
        message: 'Repair request not found'
      });
    }

    res.json({
      success: true,
      data: repair
    });
  } catch (error) {
    console.error('Error fetching repair:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch repair request'
    });
  }
});

// @route   GET /api/repairs
// @desc    Get repairs by phone number
// @access  Public
router.get('/', [
  query('phone').optional().matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid 10-digit Indian phone number'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { phone } = req.query;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required'
      });
    }

    const repairs = await Repair.find({ phone })
      .sort({ createdAt: -1 })
      .select('-__v');

    res.json({
      success: true,
      data: repairs
    });
  } catch (error) {
    console.error('Error fetching repairs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch repair requests'
    });
  }
});

module.exports = router;