const { createCrudController } = require('../utils/crudFactory');
const Message = require('../models/Message');
module.exports = createCrudController(Message, 'name');
