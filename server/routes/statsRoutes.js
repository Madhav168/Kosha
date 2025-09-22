const express = require('express');
const { requireAuth } = require('@clerk/express');
const { getDashboardStats } = require('../controllers/statsController');

const router = express.Router();

router.get('/stats/dashboard', requireAuth(), getDashboardStats);

module.exports = router;