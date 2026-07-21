const express = require('express');
const router = express.Router();
const controller = require('../controllers/TourGuideController');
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
 *   name: TourGuide
 *   description: TourGuide management API
 */

/**
 * @swagger
 * /api/admin/tourguides:
 *   get:
 *     summary: Returns a list of TourGuides
 *     tags: [TourGuide]
 *     responses:
 *       200:
 *         description: List of TourGuides
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/tourguides/{id}:
 *   get:
 *     summary: Get a TourGuide by ID
 *     tags: [TourGuide]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single TourGuide
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/tourguides:
 *   post:
 *     summary: Create a new TourGuide
 *     tags: [TourGuide]
 *     responses:
 *       201:
 *         description: Created TourGuide
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/tourguides/{id}:
 *   put:
 *     summary: Update an existing TourGuide
 *     tags: [TourGuide]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated TourGuide
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/tourguides/{id}:
 *   delete:
 *     summary: Delete a TourGuide
 *     tags: [TourGuide]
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
