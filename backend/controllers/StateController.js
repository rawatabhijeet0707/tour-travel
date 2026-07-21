const { createCrudController } = require('../utils/crudFactory');
const State = require('../models/State');
module.exports = createCrudController(State, 'name');
