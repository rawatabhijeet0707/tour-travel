const express = require('express');
const router = express.Router();
const controller = require('../controllers/DestinationController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('country').notEmpty().withMessage('country is required')
];

/**
 * @swagger
 * tags:
 *   name: Destination
 *   description: Destination management API
 */

/**
 * @swagger
 * /api/admin/destinations:
 *   get:
 *     summary: Returns a list of Destinations
 *     tags: [Destination]
 *     responses:
 *       200:
 *         description: List of Destinations
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/destinations/{id}:
 *   get:
 *     summary: Get a Destination by ID
 *     tags: [Destination]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Destination
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/destinations:
 *   post:
 *     summary: Create a new Destination
 *     tags: [Destination]
 *     responses:
 *       201:
 *         description: Created Destination
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/destinations/{id}:
 *   put:
 *     summary: Update an existing Destination
 *     tags: [Destination]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Destination
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/destinations/{id}:
 *   delete:
 *     summary: Delete a Destination
 *     tags: [Destination]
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
