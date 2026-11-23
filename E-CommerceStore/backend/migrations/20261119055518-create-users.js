import { DataTypes } from "sequelize";

export async function up({context : queryInterface}) {
  await queryInterface.createTable('Users', {
    id : {
      type : DataTypes.INTEGER,
      autoIncrement : true,
      primaryKey : true,
    },
    name : {
      type : DataTypes.STRING,
      allowNull : false,
    },
    email : {
      type : DataTypes.STRING,
      allowNull: false,
      unique : true,
    },
    password : {
      type : DataTypes.STRING,
      allowNull : false,
    },
    role : {
      type : DataTypes.ENUM('admin', 'user'),
      defaultValue : 'user',
      allowNull: false
    },
    createdAt: {
      type : DataTypes.DATE,
      allowNull : false
    },
    updatedAt : {
      type : DataTypes.DATE,
      allowNull : false
    }
  })
}

export async function down({context : queryInterface}) {
  await queryInterface.dropTable('Users');
} 