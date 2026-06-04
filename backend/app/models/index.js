import sequelize from '../config/database.js';
import User from './usersModel.js';
import House from './housesModel.js';

// Establecer asociaciones directamente
User.hasMany(House, { foreignKey: 'sellerId' });
House.belongsTo(User, { foreignKey: 'sellerId' });

export { sequelize, User, House };