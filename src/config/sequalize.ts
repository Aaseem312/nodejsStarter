import { Sequelize } from 'sequelize';
import { env } from './env';


const sequelize = new Sequelize(
  env.database.name,
  env.database.user,
  env.database.password,
  {
    host: env.database.host,
    dialect: 'mysql',
    logging: true,
  }
);

export default sequelize;