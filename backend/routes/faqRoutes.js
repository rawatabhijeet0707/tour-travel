const express = require('express');
const router = express.Router();
const controller = require('../controllers/FaqController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('question').notEmpty().withMessage('question is required')
];

/**
 * @swagger
 * tags:
 *   name: Faq
 *   description: Faq management API
 */

/**
 * @swagger
 * /api/admin/faqs:
 *   get:
 *     summary: Returns a list of Faqs
 *     tags: [Faq]
 *     responses:
 *       200:
 *         description: List of Faqs
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/faqs/{id}:
 *   get:
 *     summary: Get a Faq by ID
 *     tags: [Faq]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Faq
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/faqs:
 *   post:
 *     summary: Create a new Faq
 *     tags: [Faq]
 *     responses:
 *       201:
 *         description: Created Faq
 */
router.post('/', validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/faqs/{id}:
 *   put:
 *     summary: Update an existing Faq
 *     tags: [Faq]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Faq
 */
router.put('/:id', validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/faqs/{id}:
 *   delete:
 *     summary: Delete a Faq
 *     tags: [Faq]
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
