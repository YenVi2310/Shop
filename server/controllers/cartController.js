import db from '../models/index.js';

export const addToCart = async (req, res) => {
  try {
    const { product_id, quantity } = req.body;
    const cartItem = await db.Cart.create({ product_id, quantity });
    res.status(201).json(cartItem);
  } catch (error) {
    console.error('Lỗi thêm vào giỏ hàng:', error);
    res.status(500).json({ message: 'Lỗi thêm vào giỏ hàng', error: error.message });
  }
};

export const getCart = async (req, res) => {
  try {
    const cart = await db.Cart.findAll({ include: db.Product });
    res.status(200).json(cart);
  } catch (error) {
    console.error('Lỗi lấy giỏ hàng:', error);
    res.status(500).json({ message: 'Lỗi lấy giỏ hàng', error: error.message });
  }
};