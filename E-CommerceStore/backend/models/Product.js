import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Product =sequelize.define('Product', {
  name: {
    type:DataTypes.STRING,
    allowNull:false
  },
  description: {
    type:DataTypes.TEXT,
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull:false,
    defaultValue:0
  },
  imageUrl: {
    type:DataTypes.STRING,
    allowNull:false
  },
});