import React from 'react';
  import { useSelector, useDispatch } from 'react-redux';
  import { logout } from '../redux/authSlice';

  const Navbar = () => {
    const { isLoggedIn, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    return (
      <nav className="navbar">
        <div className="text-xl font-bold">Shop</div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="search-input"
          />
        </div>
        <div>
          {isLoggedIn ? (
            <div className="flex items-center">
              <span className="mr-4">Chào, {user?.username || 'User'}</span>
              <button
                onClick={() => dispatch(logout())}
                className="logout-btn"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <div>
              <a href="/login" className="login-btn mr-2">Đăng nhập</a>
              <a href="/register" className="register-btn">Đăng ký</a>
            </div>
          )}
        </div>
      </nav>
    );
  };

  export default Navbar;