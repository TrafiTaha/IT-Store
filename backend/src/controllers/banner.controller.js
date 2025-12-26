const Banner = require('../models/banner.model');

// @desc    Get banner
// @route   GET /api/banner
// @access  Public
exports.getBanner = async (req, res) => {
  try {
    const banner = await Banner.findOne();

    if (!banner) {
      return res.status(404).json({
        success: false,
        error: 'Banner not found'
      });
    }

    res.status(200).json({
      success: true,
      data: banner
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Create banner
// @route   POST /api/banner
// @access  Private (Admin)
exports.createBanner = async (req, res) => {
  try {
    // Check if banner already exists
    const existingBanner = await Banner.findOne();

    if (existingBanner) {
      return res.status(400).json({
        success: false,
        error: 'Banner already exists. Use PUT to update.'
      });
    }

    const banner = await Banner.create(req.body);

    res.status(201).json({
      success: true,
      data: banner
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Update banner
// @route   PUT /api/banner
// @access  Private (Admin)
exports.updateBanner = async (req, res) => {
  try {
    let banner = await Banner.findOne();

    if (!banner) {
      // If no banner exists, create one
      banner = await Banner.create(req.body);
      return res.status(201).json({
        success: true,
        data: banner
      });
    }

    // Update existing banner
    banner = await Banner.findByIdAndUpdate(banner._id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: banner
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};
