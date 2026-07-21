const express = require('express');
const router = express.Router();
const HotelRoomController = require('../controllers/HotelRoomController');

router.get('/', HotelRoomController.getAll);
router.get('/:id', HotelRoomController.getById);
router.post('/', HotelRoomController.create);
router.put('/:id', HotelRoomController.update);
router.delete('/:id', HotelRoomController.delete);

module.exports = router;
