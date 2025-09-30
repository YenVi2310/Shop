import db from '../models/index.js';

export const addProducts = async (req, res) => {
  try {
    const products = req.body.products || [
      { id: 1, name: 'Kem Chống Nắng Nâng Tông Tự Nhiên M.O.I 40ml', price: 529000, discount: 34, image: '/sale1.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 20202, rating: 5, reviews: 2 },
      { id: 2, name: 'Son Môi M.O.I Màu Đỏ 3g', price: 250000, discount: 28, image: '/sale2.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 15000, rating: 4.5, reviews: 150 },
      { id: 3, name: 'Kem Dưỡng Da Ban Đêm 50ml', price: 399000, discount: 33, image: '/sale3.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 18000, rating: 4.8, reviews: 200 },
      { id: 4, name: 'Nước Hoa Nữ Eau de Parfum 100ml', price: 799000, discount: 20, image: '/sale4.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 12000, rating: 4.7, reviews: 180 },
      { id: 5, name: 'Mặt Nạ Dưỡng Ẩm 10 miếng', price: 199000, discount: 33, image: '/sale5.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 25000, rating: 4.6, reviews: 300 },
      { id: 6, name: 'Son Môi M.O.I Màu Đỏ 3g', price: 250000, discount: 28, image: '/1.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 15000, rating: 4.5, reviews: 150 },
      { id: 7, name: 'Phấn Nền M.O.I SPF 30 30g', price: 450000, discount: 25, image: '/2.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 12000, rating: 4.7, reviews: 200 },
      { id: 8, name: 'Mascara M.O.I Volume 10ml', price: 300000, discount: 25, image: '/3.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 8000, rating: 4.6, reviews: 120 },
      { id: 9, name: 'Kẻ Mày M.O.I Auto Pencil', price: 200000, discount: 29, image: '/4.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 10000, rating: 4.5, reviews: 90 },
      { id: 10, name: 'Son Kem Lì M.O.I 4g', price: 350000, discount: 30, image: '/5.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 13000, rating: 4.8, reviews: 180 },
      { id: 11, name: 'Son Môi M.O.I Màu Cam 3g', price: 240000, discount: 29, image: '/6.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 14000, rating: 4.4, reviews: 140 },
      { id: 12, name: 'Phấn Mắt M.O.I 8g', price: 400000, discount: 27, image: '/7.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 9000, rating: 4.6, reviews: 160 },
      { id: 13, name: 'Chì Kẻ Mắt M.O.I Waterproof', price: 180000, discount: 28, image: '/8.jpg', createdAt: new Date(), updatedAt: new Date(), sold: 11000, rating: 4.5, reviews: 100 },
    ];

    await db.Product.destroy({ where: {} });

    await db.Product.bulkCreate(products, { validate: true });
    res.status(201).json({ message: 'Thêm sản phẩm thành công' });
  } catch (error) {
    console.error('Lỗi thêm sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi thêm sản phẩm', error: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await db.Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi lấy sản phẩm', error: error.message });
  }
};