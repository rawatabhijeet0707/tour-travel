const express = require('express');
const router = express.Router();
const cabController = require('../controllers/CabController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', cabController.getAll);
router.get('/:id', cabController.getById);
router.post('/', authenticate, authorizeAdmin, cabController.create);
router.put('/:id', authenticate, authorizeAdmin, cabController.update);
router.delete('/:id', authenticate, authorizeAdmin, cabController.delete);

module.exports = router;
