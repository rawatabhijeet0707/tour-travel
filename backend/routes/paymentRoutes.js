const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const PaymentSettings = require('../models/PaymentSettings');

// Get payment settings from database
const getPaymentSettings = async () => {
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
  return settings;
};

// Create Razorpay Order
router.post('/razorpay/create-order', async (req, res) => {
  try {
    const { amount, currency } = req.body;
    const settings = await getPaymentSettings();
    
    // Use Razorpay SDK
    const Razorpay = require('razorpay');
    const razorpay = new Razorpay({
      key_id: settings.razorpayKeyId,
      key_secret: settings.razorpayKeySecret
    });
    
    const options = {
      amount: amount,
      currency: currency,
      receipt: `receipt_${Date.now()}`
    };
    
    const order = await razorpay.orders.create(options);
    
    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: settings.razorpayKeyId,
      mode: settings.razorpayMode
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create PayU Order
router.post('/payu/create-order', async (req, res) => {
  try {
    const { amount, productInfo, firstName, email, phone } = req.body;
    const settings = await getPaymentSettings();
    
    const txnid = `txn_${Date.now()}`;
    const hashString = `${settings.payuMerchantKey}|${txnid}|${amount}|${productInfo}|${firstName}|${email}|||||||||||${settings.payuSalt}`;
    const hash = crypto.createHash('sha512').update(hashString).digest('hex');
    
    res.json({
      key: settings.payuMerchantKey,
      txnid,
      amount,
      productInfo,
      firstName,
      email,
      phone,
      hash,
      mode: settings.payuMode,
      surl: 'http://localhost:5173/payment/success',
      furl: 'http://localhost:5173/payment/failed'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify Payment
router.post('/verify', async (req, res) => {
  try {
    const { paymentId, orderId, signature, method, userId, packageId, flightId, amount, checkInDate, passengers } = req.body;
    
    // Create booking
    const booking = await Booking.create({
      userId,
      packageId: packageId || null,
      flightId: flightId || null,
      status: 'confirmed',
      bookingDate: new Date(),
      checkInDate: checkInDate || null,
      totalAmount: amount || 0
    });
    
    // Create payment record
    const payment = await Payment.create({
      bookingId: booking.id,
      amount: amount || 0,
      method,
      status: 'completed',
      transactionId: paymentId
    });
    
    res.json({ 
      success: true, 
      bookingId: booking.id,
      paymentId: payment.id 
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;