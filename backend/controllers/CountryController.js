const Country = require('../models/Country');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const { count, rows } = await Country.findAndCountAll({
      where: search ? { name: { [Op.like]: `%${search}%` } } : {},
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      data: rows,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching records' });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Country.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ data: item });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching record' });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await Country.create(req.body);
    res.status(201).json({ data: item });
  } catch (err) {
    res.status(500).json({ message: 'Error creating record' });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Country.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.update(req.body);
    res.json({ data: item });
  } catch (err) {
    res.status(500).json({ message: 'Error updating record' });
  }
};

exports.delete = async (req, res) => {
  try {
    const item = await Country.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ message: 'Record deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting record' });
  }
};
