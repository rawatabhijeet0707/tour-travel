const express = require('express');
const router = express.Router();
const controller = require('../controllers/VehicleController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('name').notEmpty().withMessage('name is required')
];

/**
 * @swagger
 * tags:
 *   name: Vehicle
 *   description: Vehicle management API
 */

/**
 * @swagger
 * /api/admin/vehicles:
 *   get:
 *     summary: Returns a list of Vehicles
 *     tags: [Vehicle]
 *     responses:
 *       200:
 *         description: List of Vehicles
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/vehicles/{id}:
 *   get:
 *     summary: Get a Vehicle by ID
 *     tags: [Vehicle]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Vehicle
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/vehicles:
 *   post:
 *     summary: Create a new Vehicle
 *     tags: [Vehicle]
 *     responses:
 *       201:
 *         description: Created Vehicle
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/vehicles/{id}:
 *   put:
 *     summary: Update an existing Vehicle
 *     tags: [Vehicle]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Vehicle
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/vehicles/{id}:
 *   delete:
 *     summary: Delete a Vehicle
 *     tags: [Vehicle]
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
