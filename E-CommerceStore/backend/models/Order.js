import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js'

export const Order =sequelize.define('Order', {
  userId:{
    type: DataTypes.INTEGER,
    allowNull: false
  },
  totalAmount:{
    type:DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  status: {
    type:DataTypes.ENUM('completed', 'pending'),
    allowNull: false,
    defaultValue:'pending'
  }
});