const express = require('express');
const router = express.Router();
const flightController = require('../controllers/FlightController');
const upload = require('../middleware/upload');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', flightController.getAll);
router.get('/:id', flightController.getById);
router.post('/', authenticate, authorizeAdmin, upload.single('image'), flightController.create);
router.put('/:id', authenticate, authorizeAdmin, upload.single('image'), flightController.update);
router.delete('/:id', authenticate, authorizeAdmin, flightController.delete);

module.exports = router;
