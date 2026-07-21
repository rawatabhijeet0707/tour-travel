const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');
const CrudModule = require('../utils/crudModule');

const offerCrud = new CrudModule(Offer, ['title', 'description', 'discount', 'expiryDate', 'image', 'active']);
router.get('/', offerCrud.getAll.bind(offerCrud));
router.get('/:id', offerCrud.getOne.bind(offerCrud));
router.post('/', offerCrud.create.bind(offerCrud));
router.put('/:id', offerCrud.update.bind(offerCrud));
router.delete('/:id', offerCrud.delete.bind(offerCrud));

module.exports = router;