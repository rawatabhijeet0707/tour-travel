const { Op } = require('sequelize');

exports.createCrudController = (Model, searchField = 'name') => {
  return {
    getAll: async (req, res) => {
      try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;
        const search = req.query.search || '';
        
        let whereClause = {};
        if (search) {
            if (Model.rawAttributes[searchField]) {
                whereClause[searchField] = { [Op.like]: `%${search}%` };
            }
        }

        const { count, rows } = await Model.findAndCountAll({
          where: whereClause,
          limit,
          offset,
          order: [['createdAt', 'DESC']]
        });

        res.json({
          total: count,
          pages: Math.ceil(count / limit),
          currentPage: page,
          data: rows
        });
      } catch (err) {
        res.status(500).json({ message: 'Error fetching records', error: err.message });
      }
    },

    getById: async (req, res) => {
      try {
        const item = await Model.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Not found' });
        res.json(item);
      } catch (err) {
        res.status(500).json({ message: 'Error fetching record' });
      }
    },

    create: async (req, res) => {
      try {
        const item = await Model.create(req.body);
        res.status(201).json(item);
      } catch (err) {
        res.status(500).json({ message: 'Error creating record', error: err.message });
      }
    },

    update: async (req, res) => {
      try {
        const item = await Model.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Not found' });
        await item.update(req.body);
        res.json(item);
      } catch (err) {
        res.status(500).json({ message: 'Error updating record', error: err.message });
      }
    },

    delete: async (req, res) => {
      try {
        const item = await Model.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Not found' });
        await item.destroy();
        res.json({ message: 'Deleted successfully' });
      } catch (err) {
        res.status(500).json({ message: 'Error deleting record' });
      }
    }
  };
};