const { createCrudController } = require('../utils/crudFactory');
const City = require('../models/City');
module.exports = createCrudController(City, 'name');
