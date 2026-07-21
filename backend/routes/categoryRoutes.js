const express = require('express');
const router = express.Router();
const controller = require('../controllers/CategoryController');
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
 *   name: Category
 *   description: Category management API
 */

/**
 * @swagger
 * /api/admin/categorys:
 *   get:
 *     summary: Returns a list of Categorys
 *     tags: [Category]
 *     responses:
 *       200:
 *         description: List of Categorys
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/categorys/{id}:
 *   get:
 *     summary: Get a Category by ID
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Category
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/categorys:
 *   post:
 *     summary: Create a new Category
 *     tags: [Category]
 *     responses:
 *       201:
 *         description: Created Category
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/categorys/{id}:
 *   put:
 *     summary: Update an existing Category
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Category
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/categorys/{id}:
 *   delete:
 *     summary: Delete a Category
 *     tags: [Category]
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
