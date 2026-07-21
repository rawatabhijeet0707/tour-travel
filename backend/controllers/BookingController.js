const Booking = require('../models/Booking');
const { Op } = require('sequelize');
const Flight = require('../models/Flight');
const Train = require('../models/Train');
const HotelRoom = require('../models/HotelRoom');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search;

    const where = {};
    if (search) {
      where['userId'] = { [Op.like]: '%' + search + '%' };
    }

    // Dynamic filtering based on query params (excluding page, limit, search)
    Object.keys(req.query).forEach(key => {
      if (key !== 'page' && key !== 'limit' && key !== 'search') {
        where[key] = req.query[key];
      }
    });

    const data = await Booking.findAndCountAll({ where, limit, offset });
    res.json({
      total: data.count,
      pages: Math.ceil(data.count / limit),
      currentPage: page,
      data: data.rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const data = await Booking.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const bodyData = { ...req.body };
    if (req.file) {
      bodyData.image = req.file.filename;
    }
    const data = await Booking.create(bodyData);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await Booking.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    const bodyData = { ...req.body };
    if (req.file) {
      bodyData.image = req.file.filename;
    }
    await data.update(bodyData);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const data = await Booking.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    // Update booking status to cancelled
    await booking.update({ status: 'cancelled' });

    // Release seats/rooms based on booking type
    if (booking.flightId) {
      const flight = await Flight.findByPk(booking.flightId);
      if (flight) {
        await flight.increment('seatsAvailable', { by: 1 });
      }
    }

    if (booking.trainId) {
      const train = await Train.findByPk(booking.trainId);
      if (train) {
        await train.increment('seatsAvailable', { by: 1 });
      }
    }

    if (booking.hotelRoomId) {
      const room = await HotelRoom.findByPk(booking.hotelRoomId);
      if (room) {
        // For hotel rooms, we might want to track availability differently
        // For now, we'll just update the booking status
        // You could add a field to HotelRoom model to track booked rooms
      }
    }

    res.json({ message: 'Booking cancelled successfully', data: booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
