import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/authSlice';
import {
  Row,
  Col,
  Space,
  Breadcrumb,
  Card,
  Button,
  InputNumber,
  Form,
  Input,
  Rate,
  App,
  Spin,
  Alert,
  Layout,
  ConfigProvider,
  Tag,
  Menu,
  Dropdown,
  Search,
} from 'antd';
import {
  ShoppingCartOutlined,
  HeartOutlined,
  HeartFilled,
  HomeOutlined,
  UserOutlined,
  SearchOutlined,
  DownOutlined,
} from '@ant-design/icons';
import 'antd/dist/reset.css';
import { StarFilled } from '@ant-design/icons';

// Error Boundary component
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center">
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

const { Header, Content } = Layout;
const { Meta } = Card;
const { Search: AntdSearch } = Input;
const { useForm } = Form;
const { useApp } = App;

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [reviewForm] = useForm();
  const { id } = useParams();
  const { notification } = useApp();
  const dispatch = useDispatch();
  const { myProfile } = useSelector((state) => state.auth);
  const products = useSelector((state) => state.auth.products);
  const cart = useSelector((state) => state.auth.cart);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isFavorite = false; // Có thể thay bằng logic kiểm tra từ backend sau
  const averageRate = 4.5; // Có thể lấy từ dữ liệu thực tế

  useEffect(() => {
    const fetchProduct = () => {
      const foundProduct = products.find(p => String(p.id) === id);
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        setError('Sản phẩm không tìm thấy');
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id, products]);

  const handleAddToCart = () => {
    if (!myProfile?.data?.id) {
      return notification.error({
        message: 'Lỗi',
        description: 'Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng',
      });
    }
    if (product) {
      const existingItem = cart.find(item => item.id === product.id);
      if (existingItem) {
        dispatch(addToCart({ ...product, quantity: existingItem.quantity + quantity }));
      } else {
        dispatch(addToCart({ ...product, quantity }));
      }
      notification.success({
        message: 'Thành công',
        description: 'Thêm sản phẩm vào giỏ hàng thành công',
      });
    }
  };

  const handleToggleFavorite = () => {
    // Logic thêm/xóa yêu thích (có thể tích hợp API sau)
    notification.info({
      message: 'Thông báo',
      description: isFavorite ? 'Đã xóa khỏi danh sách yêu thích' : 'Đã thêm vào danh sách yêu thích',
    });
  };

  const handleReviewProduct = (values) => {
    // Logic gửi đánh giá (có thể tích hợp API sau)
    notification.success({
      message: 'Thành công',
      description: 'Đánh giá của bạn đã được gửi',
    });
    reviewForm.resetFields();
  };

  const renderReviewForm = useMemo(() => {
    if (myProfile?.data?.id) {
      const isReviewed = false; // Có thể kiểm tra từ backend
      if (isReviewed) {
        return (
          <div style={{ padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
            Bạn đã đánh giá sản phẩm này
          </div>
        );
      }
      return (
        <div style={{ padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
          <Form
            form={reviewForm}
            name="reviewForm"
            layout="vertical"
            initialValues={{ rate: 0, comment: '' }}
            onFinish={handleReviewProduct}
          >
            <Form.Item
              label="Đánh giá sao"
              name="rate"
              rules={[
                { required: true, message: 'Nhận xét là bắt buộc' },
                { min: 1, type: 'number', message: 'Đánh giá sao là bắt buộc' },
              ]}
            >
              <Rate />
            </Form.Item>
            <Form.Item
              label="Nhận xét"
              name="comment"
              rules={[{ required: true, message: 'Nhận xét là bắt buộc' }]}
            >
              <Input.TextArea />
            </Form.Item>
            <Button type="primary" htmlType="submit" block>
              Gửi
            </Button>
          </Form>
        </div>
      );
    }
    return (
      <div style={{ padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
        Bạn chưa đăng nhập
      </div>
    );
  }, [myProfile?.data, reviewForm]);

  const renderReviewList = useMemo(() => {
    // Giả lập danh sách đánh giá (thay bằng dữ liệu từ Redux hoặc API)
    const reviewList = [
      { id: 1, user: { fullName: 'Nguyễn Văn A' }, rate: 4, comment: 'Sản phẩm tốt!' },
      { id: 2, user: { fullName: 'Trần Thị B' }, rate: 5, comment: 'Rất hài lòng!' },
    ];
    return reviewList.map((item) => (
      <div key={item.id} style={{ padding: '16px', borderBottom: '1px solid #eee' }}>
        <Space>
          <h3>{item.user.fullName}</h3>
        </Space>
        <Rate value={item.rate} disabled style={{ display: 'block', fontSize: 12 }} />
        <p>{item.comment}</p>
      </div>
    ));
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const currentPrice = product?.currentPrice || (product?.price * (1 - (product?.discount || 0) / 100));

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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center">
        <Spin size="large" fullscreen tip="Đang tải sản phẩm..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center">
        <Alert
          message="Lỗi"
          description={error || 'Sản phẩm không tồn tại'}
          type="error"
          showIcon
          action={
            <Button type="primary" onClick={() => window.location.href = '/'}>
              Về trang chủ
            </Button>
          }
        />
      </div>
    );
  }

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
          <Header
            className="bg-white shadow-md"
            style={{ backgroundColor: '#FFFFFF', color: '#1E3A8A', fontWeight: 'bold', justifyContent: 'center', height: '60px', position: 'fixed', width: '100%', top: 0, zIndex: 10 }}
          >
            <div className="flex items-center justify-between px-4 h-full">
              <div onClick={() => { window.location.href = '/'; }} style={{ cursor: 'pointer' }}>
                <img src="/logo.png" alt="Logo" style={{ height: '50px', verticalAlign: 'middle' }} />
              </div>
              <div className="flex-1 flex justify-center">
                <AntdSearch
                  placeholder="Tìm kiếm sản phẩm..."
                  allowClear
                  enterButton={<SearchOutlined />}
                  size="middle"
                  className="w-24"
                  onSearch={() => {}}
                  onChange={(e) => {}}
                />
              </div>
              <Space size="middle" align="center" className="pr-4">
                <div className="flex items-center" onClick={() => { window.location.href = '/wishlist'; }} style={{ cursor: 'pointer' }}>
                  <HeartOutlined style={{ fontSize: '18px', color: '#ba4ca2ff' }} />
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
                  <div className="flex items-center cursor-pointer">
                    <UserOutlined style={{ fontSize: '18px', color: '#333333ff' }} />
                    <span className="ml-2 text-[#1E3A8A]">Đăng nhập / Đăng ký</span>
                  </div>
                </Dropdown>
              </Space>
            </div>
          </Header>

          <div className="bg-white shadow-md pt-2 pb-1" style={{ width: '100%', position: 'fixed', top: '60px', zIndex: 9 }}>
            <Menu
              mode="horizontal"
              items={navMenuItems}
              style={{ backgroundColor: '#FFFFFF', color: '#c848a8ff', fontWeight: 'bold', justifyContent: 'center' }}
            />
          </div>

          <Content style={{ paddingTop: '120px', backgroundColor: '#FFFFFF' }}>
            <div className="container mx-auto mt-6">
              <Row gutter={[16, 16]}>
                <Col xs={24} md={10}>
                  <Card
                    cover={<img alt={product.name} src={product.image || 'https://placehold.co/600x400'} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />}
                    style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                  />
                </Col>
                <Col xs={24} md={14}>
                  <div>
                    <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>{product.name}</h1>
                    <div style={{ margin: '10px 0', color: '#888' }}>Danh mục: {product.category?.name || 'Chưa có danh mục'}</div>
                    <div style={{ marginBottom: '10px' }}>
                      <span style={{ fontSize: '24px', color: '#ff4d4f', fontWeight: 'bold' }}>{currentPrice.toLocaleString()}₫</span>
                      {product.price && (
                        <span style={{ marginLeft: '10px', textDecoration: 'line-through', color: '#888' }}>{product.price.toLocaleString()}₫</span>
                      )}
                      {product.discount && (
                        <Tag color="#ff69b4" style={{ marginLeft: '10px', borderRadius: '4px' }}>
                          {Math.abs(product.discount)}%
                        </Tag>
                      )}
                    </div>
                    <Space align="start" style={{ marginBottom: 8 }}>
                      <Rate value={averageRate} allowHalf disabled />
                      <span>{`(${averageRate ? `${averageRate} sao` : 'Chưa có đánh giá'})`}</span>
                    </Space>
                    <div style={{ margin: '8px 0' }}>
                      <InputNumber
                        value={quantity}
                        min={1}
                        onChange={(value) => setQuantity(value || 1)}
                      />
                    </div>
                    <Space>
                      <Button
                        size="large"
                        type="primary"
                        icon={<ShoppingCartOutlined />}
                        onClick={handleAddToCart}
                        style={{ backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' }}
                      >
                        Thêm vào giỏ
                      </Button>
                      <Button
                        size="large"
                        type="text"
                        danger={isFavorite}
                        icon={isFavorite ? <HeartFilled style={{ fontSize: 24 }} /> : <HeartOutlined style={{ fontSize: 24, color: '#414141' }} />}
                        onClick={handleToggleFavorite}
                      />
                      <p>0 Lượt thích</p>
                    </Space>
                    <p style={{ color: '#666', marginTop: '20px' }}>Mô tả: {product.description || 'Chưa có mô tả'}</p>
                  </div>
                </Col>
              </Row>
              <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} md={16}>
                  <Card size="small" title="Đánh giá" bordered={false}>
                    {renderReviewForm}
                    {renderReviewList}
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card size="small" title="Cấu hình" bordered={false}>
                    Cấu hình
                  </Card>
                </Col>
              </Row>
            </div>
          </Content>
        </Layout>
      </ErrorBoundary>
    </ConfigProvider>
  );
};

export default ProductDetail;