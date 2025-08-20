import { DataTypes } from 'sequelize';
import sequelize from '../config/sequalize';

const Banner = sequelize.define('Banner', {
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false
  },
  modify:{
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'homebanner',
  timestamps: false,
});

export default Banner;