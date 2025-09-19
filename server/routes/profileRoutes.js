const express = require('express');
const { requireAuth } = require('@clerk/express');
const { createProfile } = require('../controllers/profileController');

const router = express.Router();

router.post('/profile', requireAuth(), createProfile);

module.exports = router;