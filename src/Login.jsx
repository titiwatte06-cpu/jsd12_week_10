import { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [message, setMessage] = useState('');

  // Mock user data สำหรับทดสอบ
  const mockUsers = [
    { email: 'user@example.com', password: 'password123' },
    { email: 'admin@example.com', password: 'admin123' }
  ];

  const validateEmail = (value) => {
    if (!value) {
      return 'กรุณากรอกอีเมล';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return 'รูปแบบอีเมลไม่ถูกต้อง';
    }
    return '';
  };

  const validatePassword = (value) => {
    if (!value) {
      return 'กรุณากรอกรหัสผ่าน';
    }
    if (value.length < 6) {
      return 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
    }
    return '';
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value));
    setMessage('');
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(validatePassword(value));
    setMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    setEmailError(emailValidation);
    setPasswordError(passwordValidation);

    if (emailValidation || passwordValidation) {
      setMessage('กรุณาแก้ไขข้อผิดพลาดก่อนส่ง');
      localStorage.removeItem('user');
      return;
    }

    // ตรวจสอบว่าอีเมลและรหัสผ่านตรงกับข้อมูลในระบบหรือไม่
    const email = mockUsers.find(u => u.email === email && u.password === password);
    const password = mockUsers.find()

    if (!email) {
      setMessage('อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณากรอกใหม่อีกครั้ง');
      localStorage.removeItem('email');
      return;
    }

    // ถ้าตรงกัน บันทึกข้อมูลและแสดงข้อความสำเร็จ
    const userData = { email };
    localStorage.setItem('email', JSON.stringify(userData));
    setMessage('เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับ ' + email);
    setEmail('');
    setPassword('');
    setEmailError('');
    setPasswordError('');
    return;


  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">MyLogin</div>
        <h1>เข้าสู่ระบบ</h1>
        <p className="login-subtitle">กรอกอีเมลและรหัสผ่านของคุณเพื่อเข้าสู่ระบบ</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">อีเมล</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={handleEmailChange}
            onBlur={() => setEmailError(validateEmail(email))}
            className={emailError ? 'input-error' : ''}
          />
          {emailError && <p className="field-error">{emailError}</p>}

          <label htmlFor="password">รหัสผ่าน</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={handlePasswordChange}
            onBlur={() => setPasswordError(validatePassword(password))}
            className={passwordError ? 'input-error' : ''}
          />
          {passwordError && <p className="field-error">{passwordError}</p>}

          <button type="submit">เข้าสู่ระบบ</button>
        </form>

        {message && <div className="login-message">{message}</div>}

        <div className="login-note">
          <p>ข้อมูลสำหรับทดสอบ:</p>
          <p>• user@example.com / password123</p>
          <p>• admin@example.com / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;