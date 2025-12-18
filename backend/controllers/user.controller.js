const User = require('../models/User');
const Listing = require('../models/Listing');

// @desc Get public user profile + basic stats
// @route GET /api/users/:id
// @access Public
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -otp -otpExpiry -resetPasswordToken -resetPasswordExpires');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Transactions: count of listings by this user that are sold
    const transactions = await Listing.countDocuments({ seller: user._id, status: 'sold' });

    const profile = {
      id: user._id,
      name: user.name,
      college: user.college,
      year: user.year,
      department: user.department || null,
      profilePicture: user.profilePicture || null,
      verified: user.verified,
      trustScore: user.trustScore,
      createdAt: user.createdAt,
      transactions,
    };

    res.status(200).json({ success: true, data: { user: profile } });
  } catch (error) {
    console.error('Get User Error:', error);
    res.status(500).json({ success: false, message: 'Error fetching user', error: error.message });
  }
};

module.exports = { getUserById };
