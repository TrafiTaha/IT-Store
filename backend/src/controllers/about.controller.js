const About = require('../models/about.model');

// @desc    Get about
// @route   GET /api/about
// @access  Public
exports.getAbout = async (req, res) => {
  try {
    const about = await About.findOne();

    if (!about) {
      return res.status(404).json({
        success: false,
        error: 'About not found'
      });
    }

    res.status(200).json({
      success: true,
      data: about
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Create about
// @route   POST /api/about
// @access  Private (Admin)
exports.createAbout = async (req, res) => {
  try {
    // Check if about already exists
    const existingAbout = await About.findOne();

    if (existingAbout) {
      return res.status(400).json({
        success: false,
        error: 'About already exists. Use PUT to update.'
      });
    }

    const about = await About.create(req.body);

    res.status(201).json({
      success: true,
      data: about
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Update about
// @route   PUT /api/about
// @access  Private (Admin)
exports.updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();

    if (!about) {
      // If no about exists, create one
      about = await About.create(req.body);
      return res.status(201).json({
        success: true,
        data: about
      });
    }

    // Update existing about
    about = await About.findByIdAndUpdate(about._id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: about
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};
