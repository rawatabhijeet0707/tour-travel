const express = require('express');
const router = express.Router();
const Stats = require('../models/Stats');
const CrudModule = require('../utils/crudModule');

const statsCrud = new CrudModule(Stats, ['travelers', 'destinations', 'tours', 'years']);
router.get('/', statsCrud.getAll.bind(statsCrud));
router.get('/:id', statsCrud.getOne.bind(statsCrud));
router.post('/', statsCrud.create.bind(statsCrud));
router.put('/:id', statsCrud.update.bind(statsCrud));
router.delete('/:id', statsCrud.delete.bind(statsCrud));

module.exports = router;