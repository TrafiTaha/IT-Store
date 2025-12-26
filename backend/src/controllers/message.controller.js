const Message = require('../models/message.model');

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private (Admin)
exports.getMessages = async (req, res) => {
  try {
    console.log('Getting all messages');

    // Check for query parameters
    const limit = parseInt(req.query.limit) || 0;
    const sort = req.query.sort || 'createdAt';
    const direction = req.query.direction === 'asc' ? 1 : -1;
    const status = req.query.status || null;

    // Build query
    let query = {};

    // Filter by status if provided
    if (status) {
      query.status = status;
    }

    // Execute query
    let messagesQuery = Message.find(query).sort({ [sort]: direction });

    // Apply limit if provided
    if (limit > 0) {
      messagesQuery = messagesQuery.limit(limit);
    }

    const messages = await messagesQuery;

    console.log(`Found ${messages.length} messages`);

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (err) {
    console.error('Error getting messages:', err);

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};

// @desc    Get single message
// @route   GET /api/messages/:id
// @access  Private (Admin)
exports.getMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }

    res.status(200).json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error('Error getting message:', err);

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};

// @desc    Create new message
// @route   POST /api/messages
// @access  Public
exports.createMessage = async (req, res) => {
  try {
    console.log('Creating new message:', req.body);

    const message = await Message.create(req.body);

    res.status(201).json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error('Error creating message:', err);

    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);

      return res.status(400).json({
        success: false,
        error: messages
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};

// @desc    Update message
// @route   PUT /api/messages/:id
// @access  Private (Admin)
exports.updateMessage = async (req, res) => {
  try {
    console.log('Updating message:', req.params.id, req.body);

    let message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }

    message = await Message.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error('Error updating message:', err);

    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);

      return res.status(400).json({
        success: false,
        error: messages
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private (Admin)
exports.deleteMessage = async (req, res) => {
  try {
    console.log('Deleting message:', req.params.id);

    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }

    await message.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    console.error('Error deleting message:', err);

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};

// @desc    Mark message as read
// @route   PATCH /api/messages/:id/read
// @access  Private (Admin)
exports.markAsRead = async (req, res) => {
  try {
    console.log('Marking message as read:', req.params.id);

    let message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }

    // Only update if not already read
    if (message.status === 'unread') {
      message = await Message.findByIdAndUpdate(
        req.params.id,
        { status: 'read' },
        { new: true }
      );
    }

    res.status(200).json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error('Error marking message as read:', err);

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};

// @desc    Mark message as replied
// @route   PATCH /api/messages/:id/replied
// @access  Private (Admin)
exports.markAsReplied = async (req, res) => {
  try {
    console.log('Marking message as replied:', req.params.id);

    let message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }

    message = await Message.findByIdAndUpdate(
      req.params.id,
      { status: 'replied' },
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error('Error marking message as replied:', err);

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
};
