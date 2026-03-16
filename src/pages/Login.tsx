import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === '' || password === '') {
      setError('Please enter both email and password.');
      return;
    }

    // Get stored users from localStorage
    const users = JSON.parse(localStorage.getItem('restyleUsers') || '[]');
    
    // Find user with matching email and password
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (user) {
      // Store logged in user
      localStorage.setItem('restyleCurrentUser', JSON.stringify(user));
      alert('Login Successful!');
      navigate('/');
    } else {
      setError('Invalid email or password. Please try again or create an account.');
    }
  };

  const handleCreateAccount = () => {
    if (email === '' || password === '' || confirmPassword === '') {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('restyleUsers') || '[]');
    
    // Check if email already exists
    if (users.some((u: any) => u.email === email)) {
      setError('An account with this email already exists. Please login.');
      return;
    }

    // Create new user
    const newUser = {
      email,
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('restyleUsers', JSON.stringify(users));
    localStorage.setItem('restyleCurrentUser', JSON.stringify(newUser));

    alert('Account created successfully!');
    navigate('/');
  };

  const handleForgotPassword = () => {
    if (email === '') {
      alert('Please enter your email address first.');
      return;
    }
    alert('Password reset link will be sent to ' + email);
  };

  const toggleMode = () => {
    setIsCreatingAccount(!isCreatingAccount);
    setError('');
    setConfirmPassword('');
  };

  return (
    <>
      <Header />

      <section className="login-section">
        <h1>{isCreatingAccount ? 'CREATE ACCOUNT' : 'LOGIN'}</h1>
        <p>
          {isCreatingAccount 
            ? 'Create your ReStyle account to start shopping and managing your wardrobe.'
            : 'Login to your ReStyle account to see your orders, manage your items, and spend your credits.'}
        </p>

        <div className="login-box">
          {error && <div className="error">{error}</div>}

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@example.com"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />

          {isCreatingAccount && (
            <>
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="********"
              />
            </>
          )}

          {!isCreatingAccount && (
            <a href="#" className="forgot" onClick={handleForgotPassword}>
              Forgot Password?
            </a>
          )}

          <button 
            className="login-btn" 
            onClick={isCreatingAccount ? handleCreateAccount : handleLogin}
          >
            {isCreatingAccount ? 'CREATE ACCOUNT' : 'LOGIN'}
          </button>

          <a href="#" className="create-account" onClick={toggleMode}>
            {isCreatingAccount 
              ? 'Already have an account? Login' 
              : 'Create an Account'} <span>→</span>
          </a>
        </div>
      </section>

      <div className="spacer"></div>
    </>
  );
};

export default Login;
