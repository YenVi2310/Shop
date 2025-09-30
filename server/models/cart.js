import { DataTypes } from 'sequelize';

const Cart = (sequelize) => sequelize.define('Cart', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  product_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'products', key: 'id' }, onDelete: 'CASCADE' },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, {
  tableName: 'carts',
  timestamps: true,
});

Cart.associate = (models) => {
  Cart.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
};

export default Cart;