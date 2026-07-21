const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const CrudModule = require('../utils/crudModule');

const testimonialCrud = new CrudModule(Testimonial, ['name', 'image', 'rating', 'review', 'designation']);
router.get('/', testimonialCrud.getAll.bind(testimonialCrud));
router.get('/:id', testimonialCrud.getOne.bind(testimonialCrud));
router.post('/', testimonialCrud.create.bind(testimonialCrud));
router.put('/:id', testimonialCrud.update.bind(testimonialCrud));
router.delete('/:id', testimonialCrud.delete.bind(testimonialCrud));

module.exports = router;