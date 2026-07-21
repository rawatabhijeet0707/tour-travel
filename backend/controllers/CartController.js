const Cart = require('../models/Cart');
const Flight = require('../models/Flight');
const Hotel = require('../models/Hotel');
const HotelRoom = require('../models/HotelRoom');
const Cab = require('../models/Cab');

exports.getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const cartItems = await Cart.findAll({
      where: { userId, status: 'active' },
      order: [['createdAt', 'DESC']]
    });

    // Enrich cart items with details
    const enrichedItems = await Promise.all(cartItems.map(async (item) => {
      let details = null;
      if (item.itemType === 'flight') {
        details = await Flight.findByPk(item.itemId);
      } else if (item.itemType === 'hotel') {
        details = await Hotel.findByPk(item.itemId);
        if (details) {
          details.room = await HotelRoom.findByPk(item.itemId);
        }
      } else if (item.itemType === 'cab') {
        details = await Cab.findByPk(item.itemId);
      }
      
      return {
        ...item.dataValues,
        details
      };
    }));

    res.json({ data: enrichedItems });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { userId, itemType, itemId, quantity, checkInDate, checkOutDate, pickupTime, price } = req.body;

    // Check if item already exists in cart
    const existingItem = await Cart.findOne({
      where: { userId, itemType, itemId, status: 'active' }
    });

    if (existingItem) {
      // Update quantity if exists
      await existingItem.update({ 
        quantity: existingItem.quantity + (quantity || 1),
        checkInDate: checkInDate || existingItem.checkInDate,
        checkOutDate: checkOutDate || existingItem.checkOutDate,
        pickupTime: pickupTime || existingItem.pickupTime,
        price: price || existingItem.price
      });
      return res.json({ message: 'Cart updated successfully', data: existingItem });
    }

    const cartItem = await Cart.create({
      userId,
      itemType,
      itemId,
      quantity: quantity || 1,
      checkInDate,
      checkOutDate,
      pickupTime,
      price,
      status: 'active'
    });

    res.status(201).json({ message: 'Added to cart successfully', data: cartItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, checkInDate, checkOutDate, pickupTime } = req.body;

    const cartItem = await Cart.findByPk(id);
    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    await cartItem.update({
      quantity: quantity || cartItem.quantity,
      checkInDate: checkInDate || cartItem.checkInDate,
      checkOutDate: checkOutDate || cartItem.checkOutDate,
      pickupTime: pickupTime || cartItem.pickupTime
    });

    res.json({ message: 'Cart item updated successfully', data: cartItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;

    const cartItem = await Cart.findByPk(id);
    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    await cartItem.update({ status: 'removed' });

    res.json({ message: 'Removed from cart successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    const { userId } = req.params;

    await Cart.update(
      { status: 'processed' },
      { where: { userId, status: 'active' } }
    );

    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCartTotal = async (req, res) => {
  try {
    const { userId } = req.params;

    const cartItems = await Cart.findAll({
      where: { userId, status: 'active' }
    });

    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({ total, itemCount: cartItems.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
