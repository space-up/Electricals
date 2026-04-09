const express = require('express');
const Repair = require('../models/Repair');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All dashboard routes require authentication and owner/admin role
router.use(protect);
router.use(authorize('owner', 'admin'));

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private (Owner/Admin)
router.get('/stats', async (req, res) => {
  try {
    const stats = await Repair.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Convert to object format
    const statusCounts = {
      pending: 0,
      accepted: 0,
      picked_up: 0,
      at_centre: 0,
      repairing: 0,
      testing: 0,
      delivered: 0,
      declined: 0
    };

    stats.forEach(stat => {
      statusCounts[stat._id] = stat.count;
    });

    // Calculate derived stats
    const pending = statusCounts.pending;
    const inProgress = statusCounts.accepted + statusCounts.picked_up + statusCounts.at_centre + statusCounts.repairing + statusCounts.testing;
    const completed = statusCounts.delivered;

    res.json({
      success: true,
      data: {
        pending,
        inProgress,
        completed,
        total: pending + inProgress + completed
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    });
  }
});

// @route   GET /api/dashboard/repairs
// @desc    Get repairs for dashboard (paginated)
// @access  Private (Owner/Admin)
router.get('/repairs', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status; // Optional filter by status
    const skip = (page - 1) * limit;

    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const repairs = await Repair.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await Repair.countDocuments(query);

    res.json({
      success: true,
      data: {
        repairs,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard repairs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch repairs'
    });
  }
});

// @route   PUT /api/dashboard/repairs/:id/status
// @desc    Update repair status
// @access  Private (Owner/Admin)
router.put('/repairs/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, note, estimatedCharge, repairable, repairNote } = req.body;

    // Validate status
    const validStatuses = ['pending', 'accepted', 'picked_up', 'at_centre', 'repairing', 'testing', 'delivered', 'declined'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const repair = await Repair.findById(id);

    if (!repair) {
      return res.status(404).json({
        success: false,
        message: 'Repair request not found'
      });
    }

    // Update status and add to history
    repair.status = status;
    repair.statusHistory.push({
      status,
      note: note || '',
      timestamp: new Date()
    });

    // Update other fields if provided
    if (estimatedCharge !== undefined) {
      repair.estimatedCharge = estimatedCharge;
      repair.totalCharge = (estimatedCharge || 0) + repair.logisticsCharge;
    }

    if (repairable !== undefined) {
      repair.repairable = repairable;
    }

    if (repairNote !== undefined) {
      repair.repairNote = repairNote;
    }

    // Set estimated delivery for certain statuses
    if (status === 'accepted' || status === 'picked_up') {
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + (status === 'accepted' ? 2 : 1));
      repair.estimatedDelivery = deliveryDate;
    }

    await repair.save();

    res.json({
      success: true,
      message: 'Repair status updated successfully',
      data: repair
    });
  } catch (error) {
    console.error('Error updating repair status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update repair status'
    });
  }
});

// @route   GET /api/dashboard/repairs/:id
// @desc    Get detailed repair information
// @access  Private (Owner/Admin)
router.get('/repairs/:id', async (req, res) => {
  try {
    const repair = await Repair.findById(req.params.id);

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
    console.error('Error fetching repair details:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch repair details'
    });
  }
});

module.exports = router;