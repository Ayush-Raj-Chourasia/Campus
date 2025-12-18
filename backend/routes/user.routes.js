const express = require('express');
const router = express.Router();
const { getUserById } = require('../controllers/user.controller');

// Public - get user profile and basic stats
router.get('/:id', getUserById);

module.exports = router;
