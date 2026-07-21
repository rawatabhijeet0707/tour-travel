const { createCrudController } = require('../utils/crudFactory');
const Payment = require('../models/Payment');
module.exports = createCrudController(Payment, 'status');
