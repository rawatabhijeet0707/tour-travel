const { createCrudController } = require('../utils/crudFactory');
const Banner = require('../models/Banner');
module.exports = createCrudController(Banner, 'title');
