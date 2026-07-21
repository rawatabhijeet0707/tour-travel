const Cab = require('../models/Cab');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const offset = (page - 1) * limit;
    const source = req.query.source;
    const destination = req.query.destination;

    const where = {};
    if (source) where['source'] = { [Op.like]: '%' + source + '%' };
    if (destination) where['destination'] = { [Op.like]: '%' + destination + '%' };

    const data = await Cab.findAndCountAll({ where, limit, offset, order: [['pickupTime', 'ASC']] });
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
    const data = await Cab.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const data = await Cab.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await Cab.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.update(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const data = await Cab.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
