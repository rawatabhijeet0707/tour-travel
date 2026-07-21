const express = require('express');
const router = express.Router();
const PaymentSettings = require('../models/PaymentSettings');

// Get payment settings
router.get('/', async (req, res) => {
  try {
    let settings = await PaymentSettings.findOne();
    if (!settings) {
      settings = await PaymentSettings.create({
        razorpayKeyId: 'rzp_test_SCLKT5gvaOwzN3',
        razorpayKeySecret: 'gUlTnihlkB6czp7E45PTV03A',
        razorpayMode: 'test',
        payuMerchantKey: 'yp7Msz',
        payuSalt: 'G0dD5Bmd5GQ97OmLK1nVjL0cVsV7veUX',
        payuMode: 'test',
        isActive: true
      });
    }
    res.json({ data: settings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update payment settings
router.put('/:id', async (req, res) => {
  try {
    const settings = await PaymentSettings.findByPk(req.params.id);
    if (!settings) {
      return res.status(404).json({ message: 'Settings not found' });
    }
    
    await settings.update(req.body);
    res.json({ data: settings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;