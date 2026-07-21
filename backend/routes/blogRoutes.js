const express = require('express');
const router = express.Router();
const controller = require('../controllers/BlogController');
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
 *   name: Blog
 *   description: Blog management API
 */

/**
 * @swagger
 * /api/admin/blogs:
 *   get:
 *     summary: Returns a list of Blogs
 *     tags: [Blog]
 *     responses:
 *       200:
 *         description: List of Blogs
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/blogs/{id}:
 *   get:
 *     summary: Get a Blog by ID
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Blog
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/blogs:
 *   post:
 *     summary: Create a new Blog
 *     tags: [Blog]
 *     responses:
 *       201:
 *         description: Created Blog
 */
router.post('/', upload.single('image'), validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/blogs/{id}:
 *   put:
 *     summary: Update an existing Blog
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Blog
 */
router.put('/:id', upload.single('image'), validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/blogs/{id}:
 *   delete:
 *     summary: Delete a Blog
 *     tags: [Blog]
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
