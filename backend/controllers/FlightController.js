const Flight = require('../models/Flight');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const offset = (page - 1) * limit;
    const origin = req.query.origin;
    const destination = req.query.destination;
    const date = req.query.date; // format YYYY-MM-DD

    const where = {};
    if (origin) where['origin'] = { [Op.like]: '%' + origin + '%' };
    if (destination) where['destination'] = { [Op.like]: '%' + destination + '%' };
    
    // date match (ignore time)
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      
      where['departureTime'] = {
        [Op.between]: [startOfDay, endOfDay]
      };
    }

    const data = await Flight.findAndCountAll({ where, limit, offset, order: [['departureTime', 'ASC']] });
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
    const data = await Flight.findByPk(req.params.id);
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
    const data = await Flight.create(bodyData);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await Flight.findByPk(req.params.id);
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
    const data = await Flight.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
