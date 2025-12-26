const User = require('../models/user.model');
const Service = require('../models/service.model');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
exports.getStats = async (req, res) => {
  try {
    // Get user count
    const userCount = await User.countDocuments();

    // Get service count
    const productCount = await Service.countDocuments();

    // Get user distribution
    const adminCount = await User.countDocuments({ role: 'admin' });
    const regularUserCount = await User.countDocuments({ role: 'user' });

    // Get recent users
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email role createdAt');

    // Get recent services
    const recentServices = await Service.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title icon description createdAt');

    // In a real application, you would have models for orders, etc.
    // For now, we'll use mock data for some statistics
    const orderCount = 24;
    const revenue = 35750;

    // Generate weekly sales data
    const weeklyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weeklyData = [1200, 1900, 1500, 2100, 1800, 2500, 2200];

    // Generate category distribution
    const categoryDistribution = {
      labels: ['Laptops', 'Monitors', 'Accessories', 'Networking', 'Storage'],
      data: [35, 28, 22, 15, 12]
    };

    res.status(200).json({
      success: true,
      data: {
        userCount,
        productCount,
        orderCount,
        revenue,
        recentUsers,
        recentServices,
        userDistribution: {
          adminCount,
          regularUserCount
        },
        salesData: {
          labels: weeklyLabels,
          data: weeklyData
        },
        categoryDistribution
      }
    });
  } catch (err) {
    console.error('Error in getStats:', err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get user distribution
// @route   GET /api/dashboard/user-distribution
// @access  Private/Admin
exports.getUserDistribution = async (req, res) => {
  try {
    const adminCount = await User.countDocuments({ role: 'admin' });
    const regularUserCount = await User.countDocuments({ role: 'user' });

    res.status(200).json({
      success: true,
      data: {
        adminCount,
        regularUserCount
      }
    });
  } catch (err) {
    console.error('Error in getUserDistribution:', err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get sales data
// @route   GET /api/dashboard/sales
// @access  Private/Admin
exports.getSalesData = async (req, res) => {
  try {
    const { period } = req.query;
    let labels = [];
    let data = [];

    // In a real application, this would come from a sales/orders model
    // For now, we'll generate mock data based on the period
    if (period === 'week') {
      labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      data = [1200, 1900, 1500, 2100, 1800, 2500, 2200];
    } else if (period === 'month') {
      labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
      data = [7500, 9200, 8700, 10500];
    } else {
      labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      data = [22000, 24500, 28000, 26500, 30000, 29000, 32000, 31500, 34000, 36500, 38000, 42000];
    }

    res.status(200).json({
      success: true,
      data: {
        labels,
        data
      }
    });
  } catch (err) {
    console.error('Error in getSalesData:', err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// @desc    Get category distribution
// @route   GET /api/dashboard/category-distribution
// @access  Private/Admin
exports.getCategoryDistribution = async (req, res) => {
  try {
    // In a real application, this would come from a products/categories model
    // For now, we'll use mock data
    const labels = ['Laptops', 'Monitors', 'Accessories', 'Networking', 'Storage'];
    const data = [35, 28, 22, 15, 12];

    res.status(200).json({
      success: true,
      data: {
        labels,
        data
      }
    });
  } catch (err) {
    console.error('Error in getCategoryDistribution:', err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};
