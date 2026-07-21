const express = require('express');
const router = express.Router();
const controller = require('../controllers/SettingController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('keyName').notEmpty().withMessage('keyName is required')
];

/**
 * @swagger
 * tags:
 *   name: Setting
 *   description: Setting management API
 */

/**
 * @swagger
 * /api/admin/settings:
 *   get:
 *     summary: Returns a list of Settings
 *     tags: [Setting]
 *     responses:
 *       200:
 *         description: List of Settings
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/settings/{id}:
 *   get:
 *     summary: Get a Setting by ID
 *     tags: [Setting]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Setting
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/settings:
 *   post:
 *     summary: Create a new Setting
 *     tags: [Setting]
 *     responses:
 *       201:
 *         description: Created Setting
 */
router.post('/', validationRules, validate, controller.create);

/**
 * @swagger
 * /api/admin/settings/{id}:
 *   put:
 *     summary: Update an existing Setting
 *     tags: [Setting]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Setting
 */
router.put('/:id', validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/settings/{id}:
 *   delete:
 *     summary: Delete a Setting
 *     tags: [Setting]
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
