const express = require('express');
const { createEscrow, updateEscrowState, getEscrowByListing } = require('../controllers/escrow.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', protect, createEscrow);
router.put('/:id/state', protect, updateEscrowState);
router.get('/listing/:listingId', protect, getEscrowByListing);

module.exports = router;
