import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setProducts } from '../redux/authSlice';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Card, Tag, Button, Spin, Alert, Layout, Input, ConfigProvider, Space, Dropdown, Menu, Carousel } from 'antd';
import { HeartOutlined, ShoppingCartOutlined, UserOutlined, SearchOutlined, DownOutlined } from '@ant-design/icons';
import 'antd/dist/reset.css';
import { StarFilled } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Meta } = Card;
const { Search } = Input;

// Error Boundary component
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
          <Alert
            message="Lỗi không mong muốn"
            description={
              <>
                <p>Đã xảy ra lỗi: {this.state.error.message}</p>
                <Button type="primary" onClick={() => window.location.reload()}>
                  Tải lại trang
                </Button>
              </>
            }
            type="error"
            showIcon
          />
        </div>
      );
    }
    return <>{this.props.children}</>;
  }
}

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleProductClick = () => {
    navigate(`/ProductDetail/${product.id}`); // Điều hướng qua /ProductDetail/:id
  };

  const currentPrice = product.currentPrice || (product.price * (1 - (product.discount || 0) / 100));

  return (
    <Card
      hoverable
      style={{ width: 240, height: 442, borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', backgroundColor: '#FFFFFF', boxSizing: 'border-box' }}
      onClick={handleProductClick}
    >
      <div style={{ padding: '10px 0' }}>
        <img
          alt={product.name}
          src={product.image || '/sunscreen.jpg'}
          style={{ width: '100%', height: 242, objectFit: 'cover', cursor: 'pointer' }}
          onClick={handleProductClick}
        />
      </div>
      <div style={{ padding: '10px', height: 200 }}>
        <Meta
          title={<div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333', lineClamp: 2, overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }} onClick={handleProductClick}>{product.name}</div>}
          description={
            <div>
              <div style={{ color: '#888', fontSize: '10px', marginBottom: '5px' }}>Đã bán: {product.sold?.toLocaleString() || 0}</div>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', color: '#ff4d4f', fontWeight: 'bold' }}>{currentPrice.toLocaleString()}₫</span>
                {product.originalPrice && (
                  <span style={{ marginLeft: '10px', textDecoration: 'line-through', color: '#888' }}>{product.originalPrice.toLocaleString()}₫</span>
                )}
                {product.discount && (
                  <Tag color="#ff69b4" style={{ marginLeft: '10px', borderRadius: '4px' }}>
                    -{product.discount}%
                  </Tag>
                )}
              </div>
              <div style={{ color: '#888', fontSize: '12px', marginBottom: '10px' }}>
                <StarFilled style={{ color: '#ffd700', marginRight: '2px' }} />
                {product.rating || 0} ({product.reviews || 0} đánh giá)
              </div>
            </div>
          }
        />
      </div>
    </Card>
  );
};

const ProductList = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const products = useSelector((state) => state.auth.products);
  const cart = useSelector((state) => state.auth.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);

  useEffect(() => {
    const initialProducts = [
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
    ];
    setLoading(false);
    dispatch(setProducts(initialProducts));
  }, [dispatch]);

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navMenuItems = [
    { key: 'makeup', label: 'TRANG ĐIỂM', icon: <DownOutlined />, children: [
      { key: 'makeup-sub1', label: 'Son môi', onClick: () => { window.location.href = '/category/makeup'; } },
      { key: 'makeup-sub2', label: 'Phấn nền', onClick: () => { window.location.href = '/category/makeup'; } },
    ], onClick: () => { window.location.href = '/category/makeup'; } },
    { key: 'skincare', label: 'CHĂM SÓC DA', onClick: () => { window.location.href = '/category/skincare'; } },
    { key: 'perfume', label: 'NƯỚC HOA', icon: <DownOutlined />, children: [
      { key: 'perfume-sub1', label: 'Nước hoa nữ', onClick: () => { window.location.href = '/category/perfume'; } },
      { key: 'perfume-sub2', label: 'Nước hoa nam', onClick: () => { window.location.href = '/category/perfume'; } },
    ], onClick: () => { window.location.href = '/category/perfume'; } },
    { key: 'discount', label: 'ƯU ĐÃI', onClick: () => { window.location.href = '/discounts'; } },
  ];

  const authMenu = {
    items: [
      { key: 'account', label: 'Tài khoản của tôi', onClick: () => { window.location.href = '/account'; } },
    ],
    style: { backgroundColor: '#FFFFFF', color: '#1E3A8A', border: '1px solid #E5E7EB' },
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1E3A8A',
          colorBgBase: '#FFFFFF',
          colorTextBase: '#333333',
          colorError: '#EF4444',
        },
      }}
    >
      <ErrorBoundary>
        <Layout className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
          <div className="fixed w-full z-10" style={{ top: 0 }}>
            <Header
              className="bg-white shadow-md"
              style={{ backgroundColor: '#FFFFFF', color: '#1E3A8A', fontWeight: 'bold', justifyContent: 'center', height: '60px' }}
            >
              <div className="flex items-center justify-between px-4 h-full">
                <div onClick={() => { window.location.href = '/'; }} style={{ cursor: 'pointer' }}>
                  <img src="/logo.png" alt="Logo" style={{ height: '50px', verticalAlign: 'middle' }} />
                </div>
                <div className="flex-1 flex justify-center">
                  <Search
                    placeholder="Tìm kiếm sản phẩm..."
                    allowClear
                    enterButton={<SearchOutlined />}
                    size="middle"
                    className="w-24"
                    onSearch={handleSearch}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Space size="middle" align="center" className="pr-4">
                  <div className="flex items-center" onClick={() => { window.location.href = '/wishlist'; }} style={{ cursor: 'pointer' }}>
                    <HeartOutlined style={{ fontSize: '18px', color: '#ba4ca2ff' }} />
                    <span className="ml-2 text-[#1E3A8A]"></span>
                  </div>
                  <div className="relative flex items-center" onClick={() => { window.location.href = '/cart'; }} style={{ cursor: 'pointer' }}>
                    <ShoppingCartOutlined style={{ fontSize: '18px', color: '#333333' }} />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </div>
                  <Dropdown
                    menu={authMenu}
                    placement="bottomRight"
                    trigger={['click']}
                    getPopupContainer={(triggerNode) => triggerNode.parentElement}
                  >
                    <div className="flex items-center cursor-pointer" onClick={() => { window.location.href = '/login'; }}>
                      <UserOutlined style={{ fontSize: '18px', color: '#333333ff' }} />
                      <span className="ml-2 text-[#1E3A8A]">Đăng nhập / Đăng ký</span>
                    </div>
                  </Dropdown>
                </Space>
              </div>
            </Header>
            <div className="bg-white shadow-md pt-2 pb-1" style={{ width: '100%' }}>
              <Menu
                mode="horizontal"
                items={navMenuItems}
                style={{ backgroundColor: '#FFFFFF', color: '#c848a8ff', fontWeight: 'bold', justifyContent: 'center' }}
              />
            </div>
          </div>
          <Content style={{ paddingTop: '120px' }}>
            <div style={{ width: '100%', overflow: 'hidden', marginBottom: '80px' }}>
              <Carousel autoplay effect="fade" dots={true} dotPosition="bottom">
                <div>
                  <img
                    src="/slide_1_img.jpg"
                    alt="Banner 1"
                    style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <img
                    src="/slide_2_img.jpg"
                    alt="Banner 2"
                    style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <img
                    src="/slide_3_img.jpg"
                    alt="Banner 3"
                    style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <img
                    src="/slide_4_img.jpg"
                    alt="Banner 4"
                    style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                  />
                </div>
              </Carousel>
            </div>
            <div className="container mx-auto text-center" style={{ marginBottom: '80px' }}>
              <h2 className="text-2xl font-bold text-[#1E3A8A]">DANH MỤC NỔI BẬT</h2>
            </div>
            <div className="container mx-auto mt-6" style={{ display: 'flex', justifyContent: 'center', padding: '0 20px', marginBottom: '30px' }}>
              <div style={{ marginRight: '30px' }}>
                <img
                  src="/cate_feature_1_img.jpg"
                  alt="Banner lớn 1"
                  style={{ width: '675px', height: '343px', objectFit: 'cover' }}
                />
              </div>
              <div>
                <img
                  src="/cate_feature_2_img.jpg"
                  alt="Banner lớn 2"
                  style={{ width: '675px', height: '343px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="container mx-auto mt-10 mb-30" style={{ display: 'flex', justifyContent: 'center', padding: '0 20px' }}>
              <div style={{ marginRight: '30px' }}>
                <img
                  src="/categorybanner_1_img.jpg"
                  alt="Item 1"
                  style={{ width: '320px', height: '123px', objectFit: 'cover' }}
                />
              </div>
              <div style={{ marginRight: '30px' }}>
                <img
                  src="/categorybanner_2_img.jpg"
                  alt="Item 2"
                  style={{ width: '320px', height: '123px', objectFit: 'cover' }}
                />
              </div>
              <div style={{ marginRight: '30px' }}>
                <img
                  src="/categorybanner_3_img.jpg"
                  alt="Item 3"
                  style={{ width: '320px', height: '123px', objectFit: 'cover' }}
                />
              </div>
              <div>
                <img
                  src="/categorybanner_4_img.jpg"
                  alt="Item 4"
                  style={{ width: '320px', height: '123px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="container mx-auto mb-80" style={{ backgroundColor: '#ffebee', borderRadius: '10px', padding: '20px', marginTop: '20px', width: '100%', maxWidth: '1500px', marginLeft: 'auto', marginRight: 'auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <h2 className="text-2xl font-bold text-[#1E3A8A]">TOP SẢN PHẨM BÁN CHẠY</h2>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px', padding: '20px' }}>
                {products.slice(0, 5).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
            <div className="container mx-auto mt-6">
              {loading ? (
                <Spin
                  size="large"
                  tip="Đang tải sản phẩm..."
                  fullscreen
                />
              ) : error ? (
                <div className="min-h-[80vh] flex items-center justify-center">
                  <Alert
                    message="Lỗi"
                    description={error}
                    type="error"
                    showIcon
                    action={
                      <Button type="primary" onClick={() => window.location.reload()}>
                        Thử lại
                      </Button>
                    }
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-6 text-center text-[#1E3A8A]">
                    GỢI Ý HÔM NAY
                  </h2>
                  {filteredProducts.length > 0 && (
                    <div className="text-center mt-6">
                      <Button
                        type="default"
                        size="large"
                        className="bg-white text-[#1E3A8A] border-[#1E3A8A] hover:bg-[#F3F6F6]"
                        onClick={() => window.location.reload()}
                      >
                        Xem thêm sản phẩm
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="container mx-auto" style={{ marginTop: '30px', marginBottom: '80px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 className="text-2xl font-bold text-[#1E3A8A]">TRANG ĐIỂM</h2>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <Button
                    style={{
                      backgroundColor: '#f8b6c8',
                      color: '#000000',
                      borderRadius: '20px',
                      padding: '5px 15px',
                      border: 'none',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#ffe4e6';
                      e.target.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#f8b6c8';
                      e.target.style.color = '#000000';
                    }}
                  >
                    Trang Điểm
                  </Button>
                  <Button
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#000000',
                      borderRadius: '20px',
                      padding: '5px 15px',
                      border: '1px solid #000000',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#ffe4e6';
                      e.target.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#ffffff';
                      e.target.style.color = '#000000';
                    }}
                  >
                    Son Môi
                  </Button>
                  <Button
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#000000',
                      borderRadius: '20px',
                      padding: '5px 15px',
                      border: '1px solid #000000',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#ffe4e6';
                      e.target.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#ffffff';
                      e.target.style.color = '#000000';
                    }}
                  >
                    Phấn Nước
                  </Button>
                  <Button
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#000000',
                      borderRadius: '20px',
                      padding: '5px 15px',
                      border: '1px solid #000000',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#ffe4e6';
                      e.target.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#ffffff';
                      e.target.style.color = '#000000';
                    }}
                  >
                    Trang Điểm Mắt
                  </Button>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                <div style={{ width: '274px', height: '885px', flexShrink: 0 }}>
                  <img
                    src="/home_tabs_1_banner.jpg"
                    alt="Banner Trang ĐIỂM"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, calc((100% - 60px) / 4))', gap: '30px 20px' }}>
                  {products.slice(0, 8).map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </div>
            <Footer style={{ padding: '40px', backgroundColor: '#f8d7da', color: '#333', lineHeight: '1.8', textAlign: 'center' }}>
              <div className="container mx-auto" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', textAlign: 'left' }}>
                  <div>
                    <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>My Beauty Shop</h3>
                    <p>Tôn vinh vẻ đẹp tự nhiên của bạn</p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>Liên Hệ</h4>
                    <p>Địa chỉ: 123 Đường ABC, TP. HCM</p>
                    <p>Phone: 0909 123 456</p>
                    <p>Email: info@mybeautyshop.com</p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>Liên Kết Nhanh</h4>
                    <p><a href="/about" style={{ color: '#333' }}>Về Chúng Tôi</a></p>
                    <p><a href="/products" style={{ color: '#333' }}>Sản Phẩm</a></p>
                    <p><a href="/contact" style={{ color: '#333' }}>Liên Hệ</a></p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>Kết Nối</h4>
                    <p><a href="https://facebook.com" style={{ color: '#333' }}>Facebook</a></p>
                    <p><a href="https://instagram.com" style={{ color: '#333' }}>Instagram</a></p>
                    <p><a href="https://twitter.com" style={{ color: '#333' }}>Twitter</a></p>
                    <div style={{ marginTop: '10px' }}>
                      <input type="email" placeholder="Nhập email nhận tin" style={{ padding: '5px', width: '100%', marginBottom: '5px' }} />
                      <Button style={{ backgroundColor: '#1E3A8A', color: '#fff', width: '100%' }}>Đăng Ký</Button>
                    </div>
                  </div>
                </div>
              </div>
            </Footer>
          </Content>
        </Layout>
      </ErrorBoundary>
    </ConfigProvider>
  );
};

export default ProductList;