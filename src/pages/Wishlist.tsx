import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useWishlist } from '../context/WishlistContext';
import { getListings } from '../data/listings';

const conditionColor: Record<string, string> = {
  'Brand New': '#16a34a',
  'Like New': '#2563eb',
  'Good': '#d97706',
  'Fair': '#9ca3af',
};

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, isWishlisted } = useWishlist();
  const allListings = getListings();
  const items = allListings.filter(l => wishlist.includes(l.id));

  return (
    <>
      <Header />
      <div className="mkt-page">
        <div className="mkt-top-bar">
          <h1 className="mkt-title">My Wishlist</h1>
          <p className="mkt-subtitle">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
        </div>

        {items.length === 0 ? (
          <div className="wishlist-empty">
            <i className="fa-regular fa-heart"></i>
            <h2>Your wishlist is empty</h2>
            <p>Browse the marketplace and tap the heart icon to save items you love.</p>
            <button className="wishlist-browse-btn" onClick={() => navigate('/marketplace')}>
              Browse Marketplace
            </button>
          </div>
        ) : (
          <div className="mkt-grid" style={{ padding: '0 40px 40px' }}>
            {items.map(item => (
              <div className="product-card" key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}>
                <div className="product-card-img-wrap">
                  <img
                    src={item.images.Front || Object.values(item.images)[0]}
                    alt={item.title}
                    className="product-card-img"
                  />
                  <span className="product-card-condition"
                    style={{ background: conditionColor[item.condition] || '#888' }}>
                    {item.condition}
                  </span>
                  <button
                    className={`product-card-heart ${isWishlisted(item.id) ? 'wishlisted' : ''}`}
                    onClick={e => { e.stopPropagation(); toggleWishlist(item.id); }}
                    aria-label="Remove from wishlist"
                  >
                    <i className="fa-solid fa-heart"></i>
                  </button>
                </div>
                <div className="product-card-info">
                  <p className="product-card-brand">{item.brand}</p>
                  <h3 className="product-card-title">{item.title}</h3>
                  <div className="product-card-meta">
                    <span>Size: {item.size}</span>
                  </div>
                  <div className="product-card-footer">
                    <span className="product-card-price">₹{item.price.toLocaleString()}</span>
                    <button className="product-card-btn"
                      onClick={e => { e.stopPropagation(); navigate(`/product/${item.id}`); }}>
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
