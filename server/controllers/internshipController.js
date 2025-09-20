const Internship = require('../models/internshipModel.js'); // Adjust the path if necessary

exports.getAllInternships = async (req, res) => {
    try {
        const internships = await Internship.find({});
        res.status(200).json(internships);
    } catch (error) {
        console.error('Error fetching internships:', error);
        res.status(500).json({ message: 'Server error while fetching internships' });
    }
};