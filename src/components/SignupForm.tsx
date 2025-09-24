// src/components/SignupForm.tsx
import React, { useState } from 'react';
import Button from './ui/Button';
import Input from './ui/Input';

interface SignupFormProps {
  onSubmit: (email: string, password: string, confirmPassword: string, name: string) => void;
  onSwitchToLogin: () => void;
  loading?: boolean;
}

const SignupForm: React.FC<SignupFormProps> = ({ 
  onSubmit, 
  onSwitchToLogin, 
  loading = false 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.name) {
      newErrors.name = 'Họ tên là bắt buộc';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Họ tên phải có ít nhất 2 ký tự';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email là bắt buộc';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    
    if (!formData.password) {
      newErrors.password = 'Mật khẩu là bắt buộc';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Xác nhận mật khẩu là bắt buộc';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu không khớp';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData.email, formData.password, formData.confirmPassword, formData.name);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Đăng Ký</h2>
        <p className="text-gray-600 mt-2">Tạo tài khoản mới của bạn</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          type="text"
          name="name"
          placeholder="Họ và tên"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          disabled={loading}
        />

        <Input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          disabled={loading}
        />

        <Input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          disabled={loading}
        />

        <Input
          type="password"
          name="confirmPassword"
          placeholder="Xác nhận mật khẩu"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          disabled={loading}
        />

        <div className="flex items-start">
          <input type="checkbox" className="mt-1 mr-2" required />
          <span className="text-sm text-gray-600">
            Tôi đồng ý với{' '}
            <a href="#" className="text-blue-600 hover:text-blue-800">
              Điều khoản sử dụng
            </a>{' '}
            và{' '}
            <a href="#" className="text-blue-600 hover:text-blue-800">
              Chính sách bảo mật
            </a>
          </span>
        </div>

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          loading={loading}
        >
          Đăng Ký
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Đã có tài khoản?{' '}
          <button 
            onClick={onSwitchToLogin}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Đăng nhập ngay
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;