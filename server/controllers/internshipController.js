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

exports.getAllInternships = async (req, res) => {
    try {
        const internships = await Internship.find({}).sort({ postedAt: -1 }); // Sort by newest
        res.status(200).json(internships);
    } catch (error) {
        console.error('Error fetching internships:', error);
        res.status(500).json({ message: 'Server error while fetching internships' });
    }
};

exports.getInternshipById = async (req, res) => {
    try {
        const internship = await Internship.findById(req.params.id);

        if (!internship) {
            return res.status(404).json({ message: 'Internship not found' });
        }

        res.status(200).json(internship);
    } catch (error) {
        console.error('Error fetching internship by ID:', error);
        res.status(500).json({ message: 'Server error while fetching internship details' });
    }
};

exports.getRecommendedInternships = async (req, res) => {
    try {
        // Use MongoDB's aggregation pipeline to fetch 4 random documents
        const recommendations = await Internship.aggregate([
            { $sample: { size: 4 } }
        ]);

        res.status(200).json(recommendations);
    } catch (error) {
        console.error('Error fetching recommended internships:', error);
        res.status(500).json({ message: 'Server error while fetching recommendations' });
    }
};