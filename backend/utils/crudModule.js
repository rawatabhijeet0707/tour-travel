class CrudModule {
  constructor(Model, allowedFields) {
    this.Model = Model;
    this.allowedFields = allowedFields;
  }

  async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const search = req.query.search || '';
      const offset = (page - 1) * limit;

      let where = {};
      if (search) {
        const { Op } = require('sequelize');
        where = {
          [Op.or]: this.allowedFields.map(field => ({
            [field]: { [Op.like]: `%${search}%` }
          }))
        };
      }

      const { count, rows } = await this.Model.findAndCountAll({
        where,
        limit,
        offset,
        order: [['createdAt', 'DESC']]
      });

      res.json({
        data: rows,
        pagination: {
          total: count,
          page,
          limit,
          totalPages: Math.ceil(count / limit)
        }
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const item = await this.Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async create(req, res) {
  try {
    console.log('=== CREATE DEBUG ===');
    console.log('req.file:', req.file);
    console.log('req.body:', req.body);
    
    const data = { ...req.body };
    
    // Handle file uploads
    if (req.file) {
      data.image = req.file.filename;
      console.log('Image filename set:', data.image);
    }
    
    console.log('Final data to save:', data);
    const item = await this.Model.create(data);
    console.log('Created item:', item);
    res.status(201).json(item);
  } catch (error) {
    console.error('Create error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

  async update(req, res) {
    try {
      const item = await this.Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found' });
      
      const data = { ...req.body };
      
      // Handle file uploads - only update if new file provided
      if (req.file) {
        data.image = req.file.filename;
      } else {
        // Keep existing image if no new file uploaded
        delete data.image;
      }
      
      await item.update(data);
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const item = await this.Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found' });
      await item.destroy();
      res.json({ message: 'Deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
}

module.exports = CrudModule;