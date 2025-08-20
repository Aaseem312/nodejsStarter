import { DataTypes } from 'sequelize';
import sequelize from '../config/sequalize';


const Category = sequelize.define('Category', {
  category_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category_image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false
  },
  modify_date:{
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'category',
  timestamps: false,
});

export default Category;