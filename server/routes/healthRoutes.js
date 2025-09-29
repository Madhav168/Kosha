// server/routes/healthRoutes.js
const express = require('express');
const { pingServer } = require('../controllers/healthController');

const router = express.Router();

// A public route that can be called to wake up the server
router.get('/ping', pingServer);

module.exports = router;