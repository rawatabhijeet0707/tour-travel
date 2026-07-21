const express = require('express');
const router = express.Router();
const controller = require('../controllers/UserController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('firstName').notEmpty().withMessage('firstName is required')
];

/**
 * @swagger
 * tags:
 *   name: User
 *   description: User management API
 */

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Returns a list of Users
 *     tags: [User]
 *     responses:
 *       200:
 *         description: List of Users
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   get:
 *     summary: Get a User by ID
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single User
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/users:
 *   post:
 *     summary: Create a new User
 *     tags: [User]
 *     responses:
 *       201:
 *         description: Created User
 */
router.post('/', validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   put:
 *     summary: Update an existing User
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated User
 */
router.put('/:id', validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Delete a User
 *     tags: [User]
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
