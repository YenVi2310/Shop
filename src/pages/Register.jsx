import React, { useState, Component } from 'react';
import { useDispatch } from 'react-redux';
import { Row, Col, Card, Button, Spin, Alert, Layout, Input, ConfigProvider, Space, Dropdown, Menu } from 'antd';
import { HeartOutlined, ShoppingCartOutlined, UserOutlined, SearchOutlined, DownOutlined } from '@ant-design/icons';
import 'antd/dist/reset.css';

const { Header, Content } = Layout;
const { Meta } = Card;
const { Search } = Input;

// Error Boundary component
class ErrorBoundary extends Component {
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

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleRegister = () => {
    setLoading(true);
    setError('');
    // Logic đăng ký (giả lập)
    setTimeout(() => {
      setLoading(false);
      setError('Đăng ký thành công!'); // Giả lập thành công
    }, 1000);
  };

  // Menu navigation chính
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

  // Menu dropdown cho tài khoản (không cần vì đang ở trang register)
  const authMenu = {
    items: [],
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1E3A8A',
          colorBgBase: '#F3F4F6',
          colorTextBase: '#333333',
          colorError: '#EF4444',
        },
      }}
    >
      <ErrorBoundary>
        <Layout className="min-h-screen">
          {/* Topbar màu hồng */}
          <div className="fixed w-full z-10" style={{ top: 0 }}>
            {/* Hàng trên */}
            <Header
              className="shadow-md"
              style={{ backgroundColor: '#FF69B4', color: '#FFFFFF', fontWeight: 'bold', justifyContent: 'center', height: '60px' }}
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
                  />
                </div>
                <Space size="middle" align="center" className="pr-4">
                  <div className="flex items-center" onClick={() => { window.location.href = '/wishlist'; }} style={{ cursor: 'pointer' }}>
                    <HeartOutlined style={{ fontSize: '18px', color: '#FFFFFF' }} />
                  </div>
                  <div className="relative flex items-center" onClick={() => { window.location.href = '/cart'; }} style={{ cursor: 'pointer' }}>
                    <ShoppingCartOutlined style={{ fontSize: '18px', color: '#FFFFFF' }} />
                  </div>
                  <Dropdown
                    menu={authMenu}
                    placement="bottomRight"
                    trigger={['click']}
                    getPopupContainer={(triggerNode) => triggerNode.parentElement}
                  >
                    <div className="flex items-center cursor-pointer" onClick={() => { window.location.href = '/login'; }}>
                      <UserOutlined style={{ fontSize: '18px', color: '#FFFFFF' }} />
                      <span className="ml-2 text-[#FFFFFF]">Đăng nhập</span>
                    </div>
                  </Dropdown>
                </Space>
              </div>
            </Header>

            {/* Hàng dưới - Menu navigation */}
            <div className="bg-[#FF69B4] shadow-md pt-2 pb-1" style={{ width: '100%' }}>
              <Menu
                mode="horizontal"
                items={navMenuItems}
                style={{ backgroundColor: '#FF69B4', color: '#FFFFFF', fontWeight: 'bold', justifyContent: 'center' }}
              />
            </div>
          </div>

          {/* Nội dung form (không có banner) */}
          <Content style={{ paddingTop: '120px', minHeight: 'calc(100vh - 120px)' }}>
            <div className="container mx-auto mt-6">
              {loading ? (
                <Spin size="large" tip="Đang xử lý..." fullscreen />
              ) : error ? (
                <div className="min-h-[60vh] flex items-center justify-center">
                  <Alert
                    message="Thông báo"
                    description={error}
                    type={error.includes('thành công') ? 'success' : 'error'}
                    showIcon
                    action={
                      <Button type="primary" onClick={() => setError('')}>
                        Đóng
                      </Button>
                    }
                  />
                </div>
              ) : (
                <Row justify="center">
                  <Col xs={24} sm={16} md={12} lg={8}>
                    <Card
                      title="Đăng ký"
                      className="border-[#1E3A8A] bg-white text-[#1E3A8A]"
                      style={{ textAlign: 'center' }}
                    >
                      <div className="mb-4">
                        <Input
                          placeholder="Tên người dùng"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          size="large"
                          className="mb-2"
                        />
                      </div>
                      <div className="mb-4">
                        <Input
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          size="large"
                          className="mb-2"
                        />
                      </div>
                      <div className="mb-4">
                        <Input.Password
                          placeholder="Mật khẩu"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          size="large"
                          className="mb-2"
                        />
                      </div>
                      <Button
                        type="primary"
                        size="large"
                        block
                        className="bg-[#1E3A8A] hover:bg-[#2B4FB9]"
                        onClick={handleRegister}
                      >
                        Đăng ký
                      </Button>
                      <p className="mt-4 text-[#1E3A8A]">
                        Đã có tài khoản? <a href="/login">Đăng nhập ngay</a>
                      </p>
                    </Card>
                  </Col>
                </Row>
              )}
            </div>
          </Content>
        </Layout>
      </ErrorBoundary>
    </ConfigProvider>
  );
};

export default Register;