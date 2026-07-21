const { createCrudController } = require('../utils/crudFactory');
const HotelRoom = require('../models/HotelRoom');
module.exports = createCrudController(HotelRoom, 'roomType');
