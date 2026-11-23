import { DataTypes } from "sequelize"

export async function up({context : queryInterface}) {
  await queryInterface.createTable('Orders', {
    id : {
      type : DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement : true
    },
    userId : {
      type : DataTypes.INTEGER,
      allowNull : false,
      references : {
        model : 'Users',
        key : 'id'
      },
      onUpdate : 'CASCADE',
      onDelete : 'CASCADE'
    },
    totalAmount : {
      type : DataTypes.DECIMAL(10, 2),
      allowNull : false
    },
    status : {
      type : DataTypes.ENUM('completed', 'pending'),
      allowNull : false,
      defaultValue : 'pending'
    },
    createdAt : {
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
  await queryInterface.dropTable('Orders')
}

