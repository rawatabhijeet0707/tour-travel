const Testimonial = require('../models/Testimonial');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search;

    const where = {};
    if (search) {
      where['customerName'] = { [Op.like]: '%' + search + '%' };
    }

    // Dynamic filtering based on query params (excluding page, limit, search)
    Object.keys(req.query).forEach(key => {
      if (key !== 'page' && key !== 'limit' && key !== 'search') {
        where[key] = req.query[key];
      }
    });

    const data = await Testimonial.findAndCountAll({ where, limit, offset });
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
    const data = await Testimonial.findByPk(req.params.id);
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
    const data = await Testimonial.create(bodyData);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await Testimonial.findByPk(req.params.id);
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
    const data = await Testimonial.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
