// D:\Shop\src\pages\Cart.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart } from '../redux/authSlice'; // Import removeFromCart
import { Button, Table } from 'antd';

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.auth.cart);

  const columns = [
    { title: 'Tên sản phẩm', dataIndex: 'name', key: 'name' },
    { title: 'Giá', dataIndex: 'price', key: 'price', render: (price) => `${price.toLocaleString()}₫` },
    { title: 'Số lượng', dataIndex: 'quantity', key: 'quantity' },
    { title: 'Hành động', key: 'action', render: (text, record) => (
      <Button type="link" danger onClick={() => dispatch(removeFromCart({ id: record.id }))}>
        Xóa
      </Button>
    )},
  ];

  const dataSource = cart.map((item) => ({
    key: item.id,
    name: item.name,
    price: item.price * (1 - (item.discount || 0) / 100),
    quantity: item.quantity,
    id: item.id,
  }));

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Giỏ hàng</h2>
      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <Table columns={columns} dataSource={dataSource} pagination={false} />
      )}
    </div>
  );
};

export default Cart;