import { DataTypes, Sequelize } from 'sequelize';

const Product = (sequelize) => sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  discount: { type: DataTypes.INTEGER, defaultValue: 0 },
  image: { type: DataTypes.STRING(255), allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
}, {
  tableName: 'products',
  timestamps: true,
});

Product.associate = (models) => {
  // Associations nếu cần
};

export default Product;