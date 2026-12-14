// Carga UNA sola vez los modelos generados, con sus relaciones
const initModels = require('../models/init-models');
const sequelize = require('./baseDatos');

module.exports = initModels(sequelize);
