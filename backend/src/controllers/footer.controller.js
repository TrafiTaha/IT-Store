const Footer = require('../models/footer.model');

// @desc    Get footer
// @route   GET /api/footer
// @access  Public
exports.getFooter = async (req, res) => {
  try {
    const footer = await Footer.findOne();

    if (!footer) {
      return res.status(404).json({
        success: false,
        error: 'Footer not found'
      });
    }

    res.status(200).json({
      success: true,
      data: footer
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Create footer
// @route   POST /api/footer
// @access  Private (Admin)
exports.createFooter = async (req, res) => {
  try {
    // Check if footer already exists
    const existingFooter = await Footer.findOne();

    if (existingFooter) {
      return res.status(400).json({
        success: false,
        error: 'Footer already exists. Use PUT to update.'
      });
    }

    const footer = await Footer.create(req.body);

    res.status(201).json({
      success: true,
      data: footer
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Update footer
// @route   PUT /api/footer
// @access  Private (Admin)
exports.updateFooter = async (req, res) => {
  try {
    let footer = await Footer.findOne();

    if (!footer) {
      // If no footer exists, create one
      footer = await Footer.create(req.body);
      return res.status(201).json({
        success: true,
        data: footer
      });
    }

    // Update existing footer
    footer = await Footer.findByIdAndUpdate(footer._id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: footer
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};
