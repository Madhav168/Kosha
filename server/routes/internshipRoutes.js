const express = require('express');
const { getAllInternships } = require('../controllers/internshipController');

const router = express.Router();

// Route to get all internships
router.get('/internships', getAllInternships);

module.exports = router;