const express = require('express');
const { getAllInternships, getInternshipById, getRecommendedInternships } = require('../controllers/internshipController');

const router = express.Router();

// Route to get all internships
router.get('/internships', getAllInternships);
router.get('/internships/recommendations', getRecommendedInternships);
router.get('/internships/:id', getInternshipById);

module.exports = router;