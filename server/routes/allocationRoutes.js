const express = require('express');
const { requireAuth } = require('@clerk/express');
const { runAllocation, getAllocationHistory } = require('../controllers/allocationController');

const router = express.Router();

// This is a protected route. In a real app, you'd add role checks here.
router.post('/allocation/run', requireAuth(), runAllocation);
router.get('/allocation/history', requireAuth(), getAllocationHistory);

module.exports = router;