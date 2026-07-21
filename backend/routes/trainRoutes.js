const express = require('express');
const router = express.Router();
const trainController = require('../controllers/TrainController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', trainController.getAll);
router.get('/:id', trainController.getById);
router.post('/', authenticate, authorizeAdmin, trainController.create);
router.put('/:id', authenticate, authorizeAdmin, trainController.update);
router.delete('/:id', authenticate, authorizeAdmin, trainController.delete);

module.exports = router;
