const express = require('express');
const router = express.Router();
const controller = require('../controllers/PackageController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('title').notEmpty().withMessage('title is required')
];

/**
 * @swagger
 * tags:
 *   name: Package
 *   description: Package management API
 */

/**
 * @swagger
 * /api/admin/packages:
 *   get:
 *     summary: Returns a list of Packages
 *     tags: [Package]
 *     responses:
 *       200:
 *         description: List of Packages
 */
router.get('/', authenticate, authorizeAdmin, controller.getAll);
/**
 * @swagger
 * /api/admin/packages/{id}:
 *   get:
 *     summary: Get a Package by ID
 *     tags: [Package]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Package
 */
router.get('/:id', authenticate, authorizeAdmin, controller.getById);
/**
 * @swagger
 * /api/admin/packages:
 *   post:
 *     summary: Create a new Package
 *     tags: [Package]
 *     responses:
 *       201:
 *         description: Created Package
 */
router.post('/', authenticate, authorizeAdmin, upload.single('image'), validationRules, validate, controller.create);
/**
 * @swagger
 * /api/admin/packages/{id}:
 *   put:
 *     summary: Update an existing Package
 *     tags: [Package]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Package
 */
router.put('/:id', authenticate, authorizeAdmin, upload.single('image'), validationRules, validate, controller.update);
/**
 * @swagger
 * /api/admin/packages/{id}:
 *   delete:
 *     summary: Delete a Package
 *     tags: [Package]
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
router.delete('/:id', authenticate, authorizeAdmin, controller.delete);
module.exports = router;
