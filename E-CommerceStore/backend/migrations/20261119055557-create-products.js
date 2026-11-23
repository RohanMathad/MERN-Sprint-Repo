import { DataTypes } from "sequelize";

export async function up({context : queryInterface}){
  await queryInterface.createTable('Products', {
    id : {
      type : DataTypes.INTEGER,
      autoIncrement : true,
      primaryKey : true,
    },
    name : {
      type : DataTypes.STRING,
      allowNull : false,
    },
    description : {
      type : DataTypes.TEXT,
      allowNull : false
    },
    price : {
      type : DataTypes.DECIMAL(10, 2),
      allowNull : false
    },
    stock : {
      type : DataTypes.INTEGER,
      allowNull : false,
      defaultValue : 0,
    },
    imageUrl : {
      type : DataTypes.STRING,
      allowNull : false
    },
    createdAt : {
      type : DataTypes.DATE,
      allowNull : false,
    },
    updatedAt : {
      type : DataTypes.DATE,
      allowNull : false
    }
  })
}

export async function down({context : queryInterface}){
  await queryInterface.dropTable('Products');
}