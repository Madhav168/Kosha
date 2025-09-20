// server/routes/profileRoutes.js
const express = require('express');
const { requireAuth } = require('@clerk/express');
const { createProfile, getProfile, updateProfile } = require('../controllers/profileController');

const router = express.Router();

router.post('/profile', requireAuth(), createProfile);
router.get('/profile', requireAuth(), getProfile); 
router.put('/profile', requireAuth(), updateProfile);

module.exports = router;