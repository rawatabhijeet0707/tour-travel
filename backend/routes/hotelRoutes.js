const express = require('express');
const router = express.Router();
const controller = require('../controllers/HotelController');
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
 *   name: Hotel
 *   description: Hotel management API
 */

/**
 * @swagger
 * /api/admin/hotels:
 *   get:
 *     summary: Returns a list of Hotels
 *     tags: [Hotel]
 *     responses:
 *       200:
 *         description: List of Hotels
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/hotels/{id}:
 *   get:
 *     summary: Get a Hotel by ID
 *     tags: [Hotel]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Hotel
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/hotels:
 *   post:
 *     summary: Create a new Hotel
 *     tags: [Hotel]
 *     responses:
 *       201:
 *         description: Created Hotel
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/hotels/{id}:
 *   put:
 *     summary: Update an existing Hotel
 *     tags: [Hotel]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Hotel
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/hotels/{id}:
 *   delete:
 *     summary: Delete a Hotel
 *     tags: [Hotel]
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
