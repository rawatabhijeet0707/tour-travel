const express = require('express');
const router = express.Router();
const controller = require('../controllers/CouponController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validator');
const upload = require('../middleware/upload');
// const { authenticate, authorizeAdmin } = require('../middleware/auth');

const validationRules = [
  body('code').notEmpty().withMessage('code is required'),
  body('discountPercentage').optional().isFloat().withMessage('discountPercentage must be a number'),
  body('validUntil').optional().isISO8601().withMessage('validUntil must be a valid date')
];

/**
 * @swagger
 * tags:
 *   name: Coupon
 *   description: Coupon management API
 */

/**
 * @swagger
 * /api/admin/coupons:
 *   get:
 *     summary: Returns a list of Coupons
 *     tags: [Coupon]
 *     responses:
 *       200:
 *         description: List of Coupons
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/admin/coupons/{id}:
 *   get:
 *     summary: Get a Coupon by ID
 *     tags: [Coupon]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A single Coupon
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/admin/coupons:
 *   post:
 *     summary: Create a new Coupon
 *     tags: [Coupon]
 *     responses:
 *       201:
 *         description: Created Coupon
 */
router.post('/', controller.create);

/**
 * @swagger
 * /api/admin/coupons/{id}:
 *   put:
 *     summary: Update an existing Coupon
 *     tags: [Coupon]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Updated Coupon
 */
router.put('/:id', validationRules, validate, controller.update);

/**
 * @swagger
 * /api/admin/coupons/{id}:
 *   delete:
 *     summary: Delete a Coupon
 *     tags: [Coupon]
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
