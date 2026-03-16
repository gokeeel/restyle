import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const navigate = useNavigate();
  const { cartCount } = useCart();

  useEffect(() => {
    const user = localStorage.getItem('restyleCurrentUser');
    if (user) setCurrentUser(JSON.parse(user));
  }, []);

  const handleLoginClick = (e: React.MouseEvent) => {
    if (currentUser) {
      e.preventDefault();
      navigate('/profile');
    }
  };

  return (
    <header className="top-header">
      <div className="left-menu">
        <span><i className="fa-solid fa-bars"></i> Browse</span>
        <Link to="/sell">Sell</Link>
        <Link to="/clearout">Clearout</Link>
      </div>

      <div className="logo-center">
        <Link to="/">
          <img src="/logo.jpg" alt="ReStyle Logo" className="header-logo" />
          ReStyle
        </Link>
      </div>

      <div className="right-menu">
        <Link to="/login" onClick={handleLoginClick}>
          <i className="fa-regular fa-user"></i> {currentUser ? '' : 'Login'}
        </Link>
        <Link to="#"><i className="fa-regular fa-heart"></i> Wishlist</Link>
        <Link to="#"><i className="fa-solid fa-tag"></i> Offers</Link>
        <Link to="/cart" className="cart-link">
          <i className="fa-solid fa-bag-shopping"></i> Bag
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </header>
  );
};

export default Header;
