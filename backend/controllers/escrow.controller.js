const Escrow = require('../models/Escrow');
const Listing = require('../models/Listing');

// Create escrow
exports.createEscrow = async (req, res) => {
  try {
    const { listingId, amount } = req.body;
    if (!listingId || !amount) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found' });

    const escrow = await Escrow.create({
      listing: listingId,
      buyer: req.user.id,
      seller: listing.seller,
      amount,
      status: 'INITIATED'
    });

    return res.status(201).json({ success: true, data: escrow });
  } catch (error) {
    console.error('Create Escrow Error:', error);
    res.status(500).json({ success: false, message: 'Error creating escrow', error: error.message });
  }
};

// Update escrow state
exports.updateEscrowState = async (req, res) => {
  try {
    const escrowId = req.params.id;
    const { state } = req.body;

    const escrow = await Escrow.findById(escrowId);
    if (!escrow) return res.status(404).json({ success: false, message: 'Escrow not found' });

    escrow.status = state;
    await escrow.save();

    // If released, increment listing transactions
    if (state === 'RELEASED') {
      const listing = await Listing.findById(escrow.listing);
      if (listing) {
        listing.transactions = (listing.transactions || 0) + 1;
        await listing.save();
      }
    }

    res.status(200).json({ success: true, data: escrow });
  } catch (error) {
    console.error('Update Escrow Error:', error);
    res.status(500).json({ success: false, message: 'Error updating escrow', error: error.message });
  }
};

// Get escrow by listing
exports.getEscrowByListing = async (req, res) => {
  try {
    const listingId = req.params.listingId;
    const escrow = await Escrow.findOne({ listing: listingId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: escrow });
  } catch (error) {
    console.error('Get Escrow Error:', error);
    res.status(500).json({ success: false, message: 'Error fetching escrow', error: error.message });
  }
};