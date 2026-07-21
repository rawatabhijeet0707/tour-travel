const express = require('express');
const router = express.Router();
const BannerController = require('../controllers/BannerController');

router.get('/', BannerController.getAll);
router.get('/:id', BannerController.getById);
router.post('/', BannerController.create);
router.put('/:id', BannerController.update);
router.delete('/:id', BannerController.delete);

module.exports = router;
