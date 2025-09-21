const express = require('express');
const { getAllInternships, getInternshipById, getRecommendedInternships, getMatchedInternships } = require('../controllers/internshipController');
const { requireAuth } = require('@clerk/express');

const router = express.Router();

router.get('/internships', getAllInternships);
router.get('/internships/recommendations', getRecommendedInternships);
router.get('/internships/matched', requireAuth(), getMatchedInternships);
router.get('/internships/:id', getInternshipById);

module.exports = router;