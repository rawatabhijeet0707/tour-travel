const express = require('express');
const router = express.Router();
const controller = require('../controllers/GalleryController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('title').notEmpty().withMessage('title is required')
];

/**
 * @swagger
 * tags:
 *   name: Gallery
 *   description: Gallery management API
 */

/**
 * @swagger
 * /api/admin/gallerys:
 *   get:
 *     summary: Returns a list of Gallerys
 *     tags: [Gallery]
 *     responses:
 *       200:
 *         description: List of Gallerys
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/gallerys/{id}:
 *   get:
 *     summary: Get a Gallery by ID
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Gallery
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/gallerys:
 *   post:
 *     summary: Create a new Gallery
 *     tags: [Gallery]
 *     responses:
 *       201:
 *         description: Created Gallery
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/gallerys/{id}:
 *   put:
 *     summary: Update an existing Gallery
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Gallery
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/gallerys/{id}:
 *   delete:
 *     summary: Delete a Gallery
 *     tags: [Gallery]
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
