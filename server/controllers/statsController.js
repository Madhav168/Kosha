const User = require('../models/userModel');
const Internship = require('../models/internshipModel');

exports.getDashboardStats = async (req, res) => {
    try {
        const unallocatedUsers = await User.countDocuments({ allocatedInternship: null });
        const totalInternships = await Internship.countDocuments({});
        const totalCapacityResult = await Internship.aggregate([
            { $group: { _id: null, totalCapacity: { $sum: "$capacity" } } }
        ]);

        res.status(200).json({
            unallocatedUsers,
            totalInternships,
            totalCapacity: totalCapacityResult[0]?.totalCapacity || 0,
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ message: 'Server error while fetching stats.' });
    }
};