const Service = require('../models/service.model');
const mongoose = require('mongoose');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
exports.getServices = async (req, res) => {
  try {
    console.log('Getting all services');

    // Check for query parameters
    const limit = parseInt(req.query.limit) || 0;
    const sort = req.query.sort || 'order';
    const direction = req.query.direction === 'desc' ? -1 : 1;

    // Build query
    let query = Service.find();

    // Apply sorting
    query = query.sort({ [sort]: direction });

    // Apply limit if provided
    if (limit > 0) {
      query = query.limit(limit);
    }

    // Execute query
    const services = await query;

    console.log(`Found ${services.length} services:`, services.map(service => ({
      _id: service._id,
      title: service.title,
      icon: service.icon
    })));

    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (err) {
    console.error('Error getting services:', err);

    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
exports.getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        error: 'Service not found'
      });
    }

    res.status(200).json({
      success: true,
      data: service
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Create service
// @route   POST /api/services
// @access  Private (Admin)
exports.createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      data: service
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private (Admin)
exports.updateService = async (req, res) => {
  try {
    let service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        error: 'Service not found'
      });
    }

    service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: service
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private (Admin)
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        error: 'Service not found'
      });
    }

    await Service.deleteOne({ _id: req.params.id });

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get services count
// @route   GET /api/services/count
// @access  Public
exports.getServicesCount = async (req, res) => {
  try {
    const count = await Service.countDocuments();

    res.status(200).json({
      success: true,
      count
    });
  } catch (err) {
    console.error('Error getting services count:', err);

    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Search services
// @route   GET /api/services/search
// @access  Public
exports.searchServices = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required'
      });
    }

    console.log(`Searching services with query: ${query}`);

    // Create a text search query
    const searchResults = await Service.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } }
      ]
    }).limit(10);

    console.log(`Found ${searchResults.length} services matching query`);

    res.status(200).json({
      success: true,
      count: searchResults.length,
      data: searchResults
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};
