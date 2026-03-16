import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Header = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const user = localStorage.getItem('restyleCurrentUser');
    if (user) setCurrentUser(JSON.parse(user));
  }, [location]);

  useEffect(() => {
    if (showSearch && searchRef.current) searchRef.current.focus();
  }, [showSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/marketplace?q=${encodeURIComponent(search.trim())}`);
      setSearch('');
      setShowSearch(false);
    }
  };

  const isActive = (path: string) => location.pathname === path;
  const isGenderActive = (gender: string) => {
    return location.pathname === '/marketplace' && new URLSearchParams(location.search).get('gender') === gender;
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo-link">
          <img src="/logo.jpg" alt="ReStyle" className="logo-img" />
          <span className="logo-text">ReStyle</span>
        </Link>

        <nav className="header-nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/marketplace?gender=women" className={`nav-link ${isGenderActive('women') ? 'active' : ''}`}>Women</Link>
          <Link to="/marketplace?gender=men" className={`nav-link ${isGenderActive('men') ? 'active' : ''}`}>Men</Link>
          <Link to="/marketplace" className={`nav-link ${isActive('/marketplace') && !new URLSearchParams(location.search).get('gender') ? 'active' : ''}`}>Marketplace</Link>
          <Link to="/sell" className={`nav-link nav-sell ${isActive('/sell') ? 'active' : ''}`}>Sell</Link>
          <Link to="/clearout" className={`nav-link ${isActive('/clearout') ? 'active' : ''}`}>Clear Out</Link>
        </nav>

        <div className="header-actions">
          {showSearch ? (
            <form onSubmit={handleSearch} className="header-search-form">
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search items..."
                className="header-search-input"
                onBlur={() => { if (!search) setShowSearch(false); }}
              />
              <button type="submit" className="header-icon-btn">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>
          ) : (
            <button className="header-icon-btn" onClick={() => setShowSearch(true)} aria-label="Search">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          )}

          <Link to="/wishlist" className="header-icon-btn wishlist-btn" aria-label="Wishlist">
            <i className="fa-regular fa-heart"></i>
            {wishlistCount > 0 && <span className="wishlist-badge">{wishlistCount}</span>}
          </Link>

          <Link to="/cart" className="header-icon-btn cart-btn" aria-label="Cart">
            <i className="fa-solid fa-bag-shopping"></i>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {currentUser ? (
            <Link to="/profile" className="header-icon-btn user-btn" aria-label="Profile">
              <i className="fa-regular fa-user"></i>
            </Link>
          ) : (
            <Link to="/login" className="header-login-btn">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
