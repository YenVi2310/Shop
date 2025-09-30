import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models/index.js'; // Import db chứa model

export const register = async (req, res) => {
  try {
    console.log('Received data:', req.body); // Log dữ liệu nhận được
    const { username, email, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Thiếu trường yêu cầu (username hoặc password)' });
    }
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ message: 'Email không hợp lệ' });
    }
    console.log('Checking existing user with email:', email); // Log trước khi kiểm tra
    const existingUser = await db.User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email đã tồn tại' });
    }
    console.log('Creating user with:', { username, email, password }); // Log trước khi tạo
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await db.User.create({ username, email: email || null, password: hashedPassword });
    console.log('User created:', user.toJSON()); // Log sau khi tạo thành công
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '1h' });
    res.status(201).json({ message: 'Đăng ký thành công', token, user: { id: user.id, username } });
  } catch (error) {
    console.error('Lỗi đăng ký:', error.name, error.message, error.stack); // Log chi tiết lỗi
    res.status(500).json({ message: 'Đăng ký thất bại', error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body; // Sử dụng email thay vì username
    console.log('Login attempt with received data:', { email, password });
    const user = await db.User.findOne({ where: { email } }); // Tìm theo email
    if (!user || !(await bcrypt.compare(password, user.password))) {
      console.log('Login failed - User or password mismatch:', { email, userExists: !!user });
      return res.status(401).json({ message: 'Thông tin đăng nhập không hợp lệ' });
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '1h' });
    console.log('Login successful, generated token:', token);
    res.json({ token, user: { id: user.id, username: user.username } });
  } catch (error) {
    console.error('Lỗi đăng nhập - Chi tiết:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      sql: error.sql,
    });
    res.status(500).json({ message: 'Đăng nhập thất bại', error: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Lấy thông tin người dùng thất bại', error: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email là bắt buộc' });
    }
    const user = await db.User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'Email không tồn tại' });
    }
    const resetToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '1h' });
    user.reset_token = resetToken;
    user.reset_token_expiry = Date.now() + 3600000;
    await user.save();
    res.json({ message: 'Email đặt lại mật khẩu đã được gửi' });
  } catch (error) {
    res.status(500).json({ message: 'Gửi email đặt lại mật khẩu thất bại', error: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ message: 'Thiếu token hoặc mật khẩu mới' });
    }
    const user = await db.User.findOne({ where: { reset_token: token } });
    if (!user || user.reset_token_expiry < Date.now()) {
      return res.status(400).json({ message: 'Token không hợp lệ hoặc đã hết hạn' });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.reset_token = null;
    user.reset_token_expiry = null;
    await user.save();
    res.json({ message: 'Đặt lại mật khẩu thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Đặt lại mật khẩu thất bại', error: error.message });
  }
};