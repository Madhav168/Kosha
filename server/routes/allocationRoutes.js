const express = require('express');
const { requireAuth } = require('@clerk/express');
const { runAllocation } = require('../controllers/allocationController');

const router = express.Router();

// This is a protected route. In a real app, you'd add role checks here.
router.post('/allocation/run', requireAuth(), runAllocation);

module.exports = router;