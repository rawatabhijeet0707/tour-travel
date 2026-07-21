const fs = require('fs');
const path = require('path');

const backendDir = path.join(__dirname, 'backend');
const dirs = [
  'config',
  'controllers',
  'middleware',
  'models',
  'routes',
  'utils',
  'uploads'
];

// Create dirs
if (!fs.existsSync(backendDir)) fs.mkdirSync(backendDir);
dirs.forEach(d => {
  const p = path.join(backendDir, d);
  if (!fs.existsSync(p)) fs.mkdirSync(p);
});

// Models
const entities = [
  'Package', 'Category', 'Destination', 'Hotel', 'Vehicle', 
  'TourGuide', 'Booking', 'User', 'Coupon', 'Blog', 'Gallery', 
  'Testimonial', 'Faq', 'Setting'
];

const packageJson = {
  name: "tour-travel-backend",
  version: "1.0.0",
  description: "Backend for Tour & Travel System",
  main: "server.js",
  scripts: {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  dependencies: {
    "express": "^4.18.2",
    "sequelize": "^6.35.2",
    "mysql2": "^3.9.1",
    "dotenv": "^16.4.5",
    "cors": "^2.8.5",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.0.2",
    "multer": "^1.4.5-lts.1",
    "express-validator": "^7.0.1",
    "helmet": "^7.1.0",
    "morgan": "^1.10.0"
  },
  devDependencies: {
    "nodemon": "^3.0.3"
  }
};

fs.writeFileSync(path.join(backendDir, 'package.json'), JSON.stringify(packageJson, null, 2));

const envContent = `PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=tour_travel
JWT_SECRET=supersecretjwtkey
`;
fs.writeFileSync(path.join(backendDir, '.env'), envContent);

const dbConfigContent = `const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
`;
fs.writeFileSync(path.join(backendDir, 'config', 'database.js'), dbConfigContent);

const serverJsContent = `const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const sequelize = require('./config/database');

const app = express();
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Routes setup
${entities.map(e => `const ${e.toLowerCase()}Routes = require('./routes/${e.toLowerCase()}Routes');`).join('\n')}

${entities.map(e => `app.use('/api/admin/${e.toLowerCase()}s', ${e.toLowerCase()}Routes);`).join('\n')}

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced successfully');
  app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));
}).catch(err => {
  console.error('Failed to sync database', err);
});
`;
fs.writeFileSync(path.join(backendDir, 'server.js'), serverJsContent);

// Middlewares
const authMiddleware = `const jwt = require('jsonwebtoken');

exports.authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Unauthorized' });
    req.user = decoded;
    next();
  });
};

exports.authorizeAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden: Admins only' });
  }
};
`;
fs.writeFileSync(path.join(backendDir, 'middleware', 'auth.js'), authMiddleware);

const uploadMiddleware = `const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
module.exports = multer({ storage });
`;
fs.writeFileSync(path.join(backendDir, 'middleware', 'upload.js'), uploadMiddleware);


// Generate Models, Controllers, Routes
entities.forEach(entity => {
  const modelContent = `const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ${entity} = sequelize.define('${entity}', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  // TODO: Add actual fields based on Phase 2 requirements
  name: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = ${entity};
`;
  fs.writeFileSync(path.join(backendDir, 'models', entity + '.js'), modelContent);

  const controllerContent = `const ${entity} = require('../models/${entity}');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const data = await ${entity}.findAndCountAll({ limit, offset });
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
    const data = await ${entity}.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await ${entity}.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    
    await data.update(req.body);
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

  const routeContent = `const express = require('express');
const router = express.Router();
const controller = require('../controllers/${entity}Controller');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

// Note: Auth middlewares commented out for easy testing without token right now.
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
`;
  fs.writeFileSync(path.join(backendDir, 'routes', entity.toLowerCase() + 'Routes.js'), routeContent);
});

console.log("Backend scaffolding generated successfully!");
