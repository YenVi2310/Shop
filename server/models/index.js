import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import User from './User.js';
import Product from './Product.js';
import Cart from './cart.js'; 

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'shop_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'yenvivi2005',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: console.log,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    timezone: '+07:00', 
  }
);

const db = {
  sequelize,
  Sequelize,
  User: User(sequelize, Sequelize.DataTypes),
  Product: Product(sequelize, Sequelize.DataTypes),
  Cart: Cart(sequelize, Sequelize.DataTypes), 
};

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});


(async () => {
  try {
    await sequelize.authenticate();
    console.log('Kết nối database thành công.');
    await sequelize.sync({ alter: true });
  } catch (error) {
    console.error('Lỗi kết nối database:', error);
  }
})();

export default db;