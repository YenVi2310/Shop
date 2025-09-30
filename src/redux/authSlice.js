// D:\Shop\src\redux\authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: false,
    token: null,
    products: [
      { id: 1, name: 'Kem Chống Nắng Nâng Tông Tự Nhiên M.O.I 40ml', image: '/sale1.jpg', sold: 20202, currentPrice: 529000, originalPrice: 799000, discount: 34, rating: 5, reviews: 2 },
      { id: 2, name: 'Son Môi M.O.I Màu Đỏ 3g', image: '/sale2.jpg', sold: 15000, currentPrice: 250000, originalPrice: 350000, discount: 28, rating: 4.5, reviews: 150 },
      { id: 3, name: 'Kem Dưỡng Da Ban Đêm 50ml', image: '/sale3.jpg', sold: 18000, currentPrice: 399000, originalPrice: 599000, discount: 33, rating: 4.8, reviews: 200 },
      { id: 4, name: 'Nước Hoa Nữ Eau de Parfum 100ml', image: '/sale4.jpg', sold: 12000, currentPrice: 799000, originalPrice: 999000, discount: 20, rating: 4.7, reviews: 180 },
      { id: 5, name: 'Mặt Nạ Dưỡng Ẩm 10 miếng', image: '/sale5.jpg', sold: 25000, currentPrice: 199000, originalPrice: 299000, discount: 33, rating: 4.6, reviews: 300 },
      { id: 6, name: 'Son Môi M.O.I Màu Đỏ 3g', image: '/1.jpg', sold: 15000, currentPrice: 250000, originalPrice: 350000, discount: 28, rating: 4.5, reviews: 150 },
      { id: 7, name: 'Phấn Nền M.O.I SPF 30 30g', image: '/2.jpg', sold: 12000, currentPrice: 450000, originalPrice: 600000, discount: 25, rating: 4.7, reviews: 200 },
      { id: 8, name: 'Mascara M.O.I Volume 10ml', image: '/3.jpg', sold: 8000, currentPrice: 300000, originalPrice: 400000, discount: 25, rating: 4.6, reviews: 120 },
      { id: 9, name: 'Kẻ Mày M.O.I Auto Pencil', image: '/4.jpg', sold: 10000, currentPrice: 200000, originalPrice: 280000, discount: 29, rating: 4.5, reviews: 90 },
      { id: 10, name: 'Son Kem Lì M.O.I 4g', image: '/5.jpg', sold: 13000, currentPrice: 350000, originalPrice: 500000, discount: 30, rating: 4.8, reviews: 180 },
      { id: 11, name: 'Son Môi M.O.I Màu Cam 3g', image: '/6.jpg', sold: 14000, currentPrice: 240000, originalPrice: 340000, discount: 29, rating: 4.4, reviews: 140 },
      { id: 12, name: 'Phấn Mắt M.O.I 8g', image: '/7.jpg', sold: 9000, currentPrice: 400000, originalPrice: 550000, discount: 27, rating: 4.6, reviews: 160 },
      { id: 13, name: 'Chì Kẻ Mắt M.O.I Waterproof', image: '/8.jpg', sold: 11000, currentPrice: 180000, originalPrice: 250000, discount: 28, rating: 4.5, reviews: 100 },
    ],
    cart: [],
  },
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      localStorage.removeItem('token');
    },
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    addToCart: (state, action) => {
      const item = state.cart.find((p) => p.id === action.payload.id);
      if (item) {
        item.quantity += action.payload.quantity || 1;
      } else {
        state.cart.push({ ...action.payload, quantity: action.payload.quantity || 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload.id);
    },
  },
});

export const { login, logout, setProducts, addToCart, removeFromCart } = authSlice.actions;
export default authSlice.reducer;