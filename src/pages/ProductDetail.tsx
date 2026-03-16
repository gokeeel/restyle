import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import { getListingById } from '../data/listings';
import type { Listing } from '../data/listings';
import { useCart } from '../context/CartContext';

const stars = (rating: number) => {
  return Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < Math.round(rating) ? '#f59e0b' : '#d1d5db' }}>★</span>
  ));
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [listing, setListing] = useState<Listing | null>(null);
  const [activeImg, setActiveImg] = useState<string>('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!id) { navigate('/marketplace'); return; }
    const found = getListingById(id);
    if (!found) { navigate('/marketplace'); return; }
    setListing(found);
    const firstImg = found.images.Front || Object.values(found.images).find(Boolean) || '';
    setActiveImg(firstImg);
  }, [id, navigate]);

  if (!listing) return null;

  const images = Object.entries(listing.images)
    .filter(([, v]) => v)
    .map(([k, v]) => ({ label: k, src: v as string }));

  const handleAddToCart = () => {
    addToCart({
      id: Math.abs(listing.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)),
      name: listing.title,
      price: listing.price,
      image: activeImg,
      sku: listing.id,
      inStock: listing.status === 'available',
    });
    setToast('Added to cart!');
    setTimeout(() => setToast(''), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  return (
    <>
      <Header />

      {toast && (
        <div className="toast-notification">
          <i className="fa-solid fa-circle-check"></i> {toast}
        </div>
      )}

      <div className="pd-page">
        <div className="pd-breadcrumb">
          <Link to="/">Home</Link> / <Link to="/marketplace">Marketplace</Link> / <span>{listing.title}</span>
        </div>

        <div className="pd-layout">
          <div className="pd-gallery">
            <div className="pd-main-img-wrap">
              <img src={activeImg} alt={listing.title} className="pd-main-img" />
            </div>
            <div className="pd-thumbnails">
              {images.map(({ label, src }) => (
                <div
                  key={label}
                  className={`pd-thumb ${activeImg === src ? 'active' : ''}`}
                  onClick={() => setActiveImg(src)}
                >
                  <img src={src} alt={label} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pd-info">
            <div className="pd-category-tag">{listing.category}</div>
            <h1 className="pd-title">{listing.title}</h1>
            <p className="pd-brand">{listing.brand}</p>

            <div className="pd-price-row">
              <span className="pd-price">₹{listing.price.toLocaleString()}</span>
              <span className="pd-condition-badge"
                style={{
                  background: listing.condition === 'Brand New' ? '#dcfce7' :
                    listing.condition === 'Like New' ? '#dbeafe' :
                    listing.condition === 'Good' ? '#fef3c7' : '#f3f4f6',
                  color: listing.condition === 'Brand New' ? '#16a34a' :
                    listing.condition === 'Like New' ? '#2563eb' :
                    listing.condition === 'Good' ? '#d97706' : '#6b7280',
                }}>
                {listing.condition}
              </span>
            </div>

            <div className="pd-details">
              <div className="pd-detail-row">
                <span className="pd-detail-label">Size</span>
                <span className="pd-detail-value">{listing.size}</span>
              </div>
              <div className="pd-detail-row">
                <span className="pd-detail-label">Category</span>
                <span className="pd-detail-value">{listing.category}</span>
              </div>
              {listing.color && (
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Color</span>
                  <span className="pd-detail-value">{listing.color}</span>
                </div>
              )}
            </div>

            <div className="pd-description">
              <h3>Description</h3>
              <p>{listing.description}</p>
            </div>

            <div className="pd-seller">
              <h3>Seller Information</h3>
              <div className="pd-seller-card">
                <div className="pd-seller-avatar">
                  <i className="fa-regular fa-user"></i>
                </div>
                <div className="pd-seller-details">
                  <p className="pd-seller-name">{listing.sellerName}</p>
                  <p className="pd-seller-meta">
                    <span className="pd-seller-rating">{stars(listing.sellerRating)} {listing.sellerRating}</span>
                  </p>
                  <p className="pd-seller-location">
                    <i className="fa-solid fa-location-dot"></i> {listing.sellerLocation}
                  </p>
                </div>
              </div>
            </div>

            <div className="pd-actions">
              <button className="pd-add-cart-btn" onClick={handleAddToCart}
                disabled={listing.status === 'sold'}>
                <i className="fa-solid fa-bag-shopping"></i>
                {listing.status === 'sold' ? 'Sold Out' : 'Add to Cart'}
              </button>
              <button className="pd-buy-btn" onClick={handleBuyNow}
                disabled={listing.status === 'sold'}>
                Buy Now
              </button>
            </div>

            <div className="pd-trust-badges">
              <div className="pd-trust-badge">
                <i className="fa-solid fa-rotate-left"></i>
                <span>30-Day Returns</span>
              </div>
              <div className="pd-trust-badge">
                <i className="fa-solid fa-shield-halved"></i>
                <span>Satisfaction Guaranteed</span>
              </div>
            </div>

            <p className="pd-shipping-note">
              <i className="fa-solid fa-truck"></i> Free shipping on orders over ₹1,500
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
