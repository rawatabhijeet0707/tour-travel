const express = require('express');
const router = express.Router();
const controller = require('../controllers/BookingController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('userId').notEmpty().withMessage('userId is required')
];

/**
 * @swagger
 * tags:
 *   name: Booking
 *   description: Booking management API
 */

/**
 * @swagger
 * /api/admin/bookings:
 *   get:
 *     summary: Returns a list of Bookings
 *     tags: [Booking]
 *     responses:
 *       200:
 *         description: List of Bookings
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/bookings/{id}:
 *   get:
 *     summary: Get a Booking by ID
 *     tags: [Booking]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Booking
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/bookings:
 *   post:
 *     summary: Create a new Booking
 *     tags: [Booking]
 *     responses:
 *       201:
 *         description: Created Booking
 */
router.post('/', validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/bookings/{id}:
 *   put:
 *     summary: Update an existing Booking
 *     tags: [Booking]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Booking
 */
router.put('/:id', validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/bookings/{id}:
 *   delete:
 *     summary: Delete a Booking
 *     tags: [Booking]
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
