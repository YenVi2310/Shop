import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { login, setProducts } from '../redux/authSlice';
import Login from './Login';
import Register from './Register';
import ProductList from './ProductList';
import Cart from './Cart';
import ProductDetail from './ProductDetail'; 

const App = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(login({ token }));
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products'); // Điều chỉnh URL API
        if (!response.ok) throw new Error('Không thể tải sản phẩm');
        const data = await response.json();
        dispatch(setProducts(data));
      } catch (error) {
        console.error('Lỗi fetch sản phẩm:', error);
      }
    };
    fetchProducts();
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!isLoggedIn ? <Login /> : <Navigate to="/products" />} />
        <Route path="/register" element={!isLoggedIn ? <Register /> : <Navigate to="/products" />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/ProductDetail/:id" element={<ProductDetail />} /> {/* Cập nhật route */}
        <Route path="/" element={<Navigate to="/products" />} />
      </Routes>
    </Router>
  );
};

export default App;