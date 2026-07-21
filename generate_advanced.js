const fs = require('fs');
const path = require('path');

const backendDir = path.join(__dirname, 'backend');

// Entity Definitions with fields for realistic mock and validation
const entities = {
  Package: {
    fields: {
      title: 'STRING', description: 'TEXT', price: 'FLOAT', duration: 'INTEGER', image: 'STRING'
    },
    hasImage: true
  },
  Category: {
    fields: { name: 'STRING', description: 'TEXT', image: 'STRING' },
    hasImage: true
  },
  Destination: {
    fields: { country: 'STRING', state: 'STRING', city: 'STRING', description: 'TEXT', image: 'STRING' },
    hasImage: true
  },
  Hotel: {
    fields: { name: 'STRING', address: 'STRING', rating: 'FLOAT', amenities: 'TEXT', image: 'STRING' },
    hasImage: true
  },
  Vehicle: {
    fields: { name: 'STRING', type: 'STRING', capacity: 'INTEGER', pricePerDay: 'FLOAT', image: 'STRING' },
    hasImage: true
  },
  TourGuide: {
    fields: { name: 'STRING', email: 'STRING', phone: 'STRING', languages: 'STRING', image: 'STRING' },
    hasImage: true
  },
  Booking: {
    fields: { userId: 'INTEGER', packageId: 'INTEGER', bookingDate: 'DATE', status: 'STRING', totalAmount: 'FLOAT' },
    hasImage: false
  },
  User: {
    fields: { firstName: 'STRING', lastName: 'STRING', email: 'STRING', password: 'STRING', role: 'STRING' },
    hasImage: false
  },
  Coupon: {
    fields: { code: 'STRING', discountPercentage: 'FLOAT', validUntil: 'DATE' },
    hasImage: false
  },
  Blog: {
    fields: { title: 'STRING', content: 'TEXT', authorId: 'INTEGER', image: 'STRING' },
    hasImage: true
  },
  Gallery: {
    fields: { title: 'STRING', description: 'TEXT', image: 'STRING' },
    hasImage: true
  },
  Testimonial: {
    fields: { customerName: 'STRING', review: 'TEXT', rating: 'FLOAT', image: 'STRING' },
    hasImage: true
  },
  Faq: {
    fields: { question: 'STRING', answer: 'TEXT' },
    hasImage: false
  },
  Setting: {
    fields: { keyName: 'STRING', value: 'TEXT' },
    hasImage: false
  }
};

// 1. Generate Models
Object.keys(entities).forEach(entity => {
  const schema = entities[entity].fields;
  let fieldsStr = Object.keys(schema).map(key => `  ${key}: {\n    type: DataTypes.${schema[key]},\n    allowNull: true\n  }`).join(',\n');
  
  const modelContent = `const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ${entity} = sequelize.define('${entity}', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
${fieldsStr}
});

module.exports = ${entity};
`;
  fs.writeFileSync(path.join(backendDir, 'models', entity + '.js'), modelContent);
});

// 2. Generate Validator Middleware
const validatorContent = `const { validationResult } = require('express-validator');

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
`;
fs.writeFileSync(path.join(backendDir, 'middleware', 'validator.js'), validatorContent);

// 3. Generate Controllers with Filtering/Searching
Object.keys(entities).forEach(entity => {
  const searchField = Object.keys(entities[entity].fields)[0]; // e.g., 'title' or 'name'

  const controllerContent = `const ${entity} = require('../models/${entity}');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search;

    const where = {};
    if (search) {
      where['${searchField}'] = { [Op.like]: '%' + search + '%' };
    }

    // Dynamic filtering based on query params (excluding page, limit, search)
    Object.keys(req.query).forEach(key => {
      if (key !== 'page' && key !== 'limit' && key !== 'search') {
        where[key] = req.query[key];
      }
    });

    const data = await ${entity}.findAndCountAll({ where, limit, offset });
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
    const data = await ${entity}.findByPk(req.params.id);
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
      bodyData.image = req.file.path;
    }
    const data = await ${entity}.create(bodyData);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await ${entity}.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    const bodyData = { ...req.body };
    if (req.file) {
      bodyData.image = req.file.path;
    }
    await data.update(bodyData);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const data = await ${entity}.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
`;
  fs.writeFileSync(path.join(backendDir, 'controllers', entity + 'Controller.js'), controllerContent);
});

// 4. Generate Routes with Validator & Multer & Swagger JSDoc
Object.keys(entities).forEach(entity => {
  const hasImage = entities[entity].hasImage;
  const firstField = Object.keys(entities[entity].fields)[0];

  const routeContent = `const express = require('express');
const router = express.Router();
const controller = require('../controllers/${entity}Controller');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('${firstField}').notEmpty().withMessage('${firstField} is required')
];

/**
 * @swagger
 * tags:
 *   name: ${entity}
 *   description: ${entity} management API
 */

/**
 * @swagger
 * /api/admin/${entity.toLowerCase()}s:
 *   get:
 *     summary: Returns a list of ${entity}s
 *     tags: [${entity}]
 *     responses:
 *       200:
 *         description: List of ${entity}s
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/${entity.toLowerCase()}s/{id}:
 *   get:
 *     summary: Get a ${entity} by ID
 *     tags: [${entity}]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single ${entity}
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/${entity.toLowerCase()}s:
 *   post:
 *     summary: Create a new ${entity}
 *     tags: [${entity}]
 *     responses:
 *       201:
 *         description: Created ${entity}
 */
router.post('/', ${hasImage ? "upload.single('image'), " : ""}validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/${entity.toLowerCase()}s/{id}:
 *   put:
 *     summary: Update an existing ${entity}
 *     tags: [${entity}]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated ${entity}
 */
router.put('/:id', ${hasImage ? "upload.single('image'), " : ""}validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/${entity.toLowerCase()}s/{id}:
 *   delete:
 *     summary: Delete a ${entity}
 *     tags: [${entity}]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted successfully
 */
router.delete('/:id', controller.delete);

module.exports = router;
`;
  fs.writeFileSync(path.join(backendDir, 'routes', entity.toLowerCase() + 'Routes.js'), routeContent);
});

// 5. Setup Swagger Config
const swaggerContent = `const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tour & Travel Admin API',
      version: '1.0.0',
      description: 'API documentation for the Tour & Travel Management System Admin panel'
    },
    servers: [
      {
        url: 'http://localhost:5000'
      }
    ]
  },
  apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

module.exports = setupSwagger;
`;
fs.writeFileSync(path.join(backendDir, 'config', 'swagger.js'), swaggerContent);

console.log("Advanced features injected successfully!");
