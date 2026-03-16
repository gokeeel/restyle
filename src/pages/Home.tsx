import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { getListings } from '../data/listings';
import type { Listing } from '../data/listings';
import { useWishlist } from '../context/WishlistContext';

const conditionColor: Record<string, string> = {
  'Brand New': '#16a34a',
  'Like New': '#2563eb',
  'Good': '#d97706',
  'Fair': '#9ca3af',
};

const genderLabel: Record<string, string> = {
  women: 'Women',
  men: 'Men',
  unisex: 'Unisex',
};

const CATEGORIES = [
  { label: 'Jackets & Coats', value: 'Jackets', img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&q=80' },
  { label: 'Dresses', value: 'Dresses', img: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=400&q=80' },
  { label: 'Sweatshirts', value: 'Tops', img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80' },
  { label: 'Tops', value: 'Tops', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80' },
  { label: 'Trousers', value: 'Pants', img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80' },
  { label: 'Jeans', value: 'Pants', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80' },
  { label: 'Skirts', value: 'Skirts', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80' },
];

const Home = () => {
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const bannerImages = [
    "/banner1.jpg",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
  ];

  const [currentBanner, setCurrentBanner] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    setListings(getListings().filter(l => l.status === 'available'));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => setCurrentBanner(index);
  const nextSlide = () => setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
  const prevSlide = () => setCurrentBanner((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);

  const sevenDaysAgo = Date.now() - 7 * 86400000;
  const newInItems = listings
    .filter(l => new Date(l.createdAt).getTime() > sevenDaysAgo)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const allBrands = [...new Set(listings.map(l => l.brand))];

  const mostLovedItems = [...listings]
    .sort((a, b) => b.sellerRating - a.sellerRating)
    .slice(0, 4);

  const renderProductCard = (item: Listing) => (
    <div className="product-card" key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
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
        {item.gender && (
          <span className={`product-card-gender-tag gender-${item.gender}`}>
            {genderLabel[item.gender]}
          </span>
        )}
        <button
          className={`product-card-heart ${isWishlisted(item.id) ? 'wishlisted' : ''}`}
          onClick={e => { e.stopPropagation(); toggleWishlist(item.id); }}
          aria-label={isWishlisted(item.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <i className={isWishlisted(item.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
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
  );

  return (
    <>
      <Header />

      {/* SEARCH SECTION */}
      <section className="search-bar">
        <h2>WOMEN</h2>
        <div className="search-box">
          <input type="text" placeholder="Search for quality pre-loved fashion" />
          <button aria-label="Search">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
        <Link to="/marketplace?gender=men" className="shop-men">
          Shop Men <i className="fa-solid fa-arrow-right"></i>
        </Link>
      </section>

      {/* HERO */}
      <section className="hero">
        <img src={bannerImages[currentBanner]} className="hero-img" alt="ReStyle Banner" />
        <div className="hero-overlay"></div>
        <div className="banner-arrow banner-arrow-left" onClick={prevSlide}>
          <i className="fa-solid fa-chevron-left"></i>
        </div>
        <div className="banner-arrow banner-arrow-right" onClick={nextSlide}>
          <i className="fa-solid fa-chevron-right"></i>
        </div>
        <div className="banner-dots">
          {bannerImages.map((_, index) => (
            <span key={index}
              className={`banner-dot ${currentBanner === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}>
            </span>
          ))}
        </div>
        <div className="hero-content">
          <h1>WE LOVE PRE-LOVED</h1>
          <p>Shop quality second-hand fashion</p>
          <Link to="/marketplace" className="btn">SHOP NOW</Link>
        </div>
      </section>

      {/* IMAGE CATEGORIES — all clickable */}
      <section className="section categories-section">
        <h2>WOMEN'S CATEGORIES</h2>
        <div className="category-grid">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.label}
              to={`/marketplace?category=${encodeURIComponent(cat.value)}`}
              className="category-card"
            >
              <img src={cat.img} alt={cat.label} />
              <p>{cat.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW IN */}
      {newInItems.length > 0 && (
        <section className="section home-curated-section">
          <div className="curated-header">
            <h2>NEW IN</h2>
            <Link to="/marketplace" className="curated-view-all">View All →</Link>
          </div>
          <div className="curated-grid">
            {newInItems.map(renderProductCard)}
          </div>
        </section>
      )}

      {/* TRENDING BRANDS */}
      <section className="section home-curated-section">
        <h2>TRENDING BRANDS</h2>
        <div className="trending-brands-row">
          {allBrands.map(brand => (
            <Link
              key={brand}
              to={`/marketplace?q=${encodeURIComponent(brand)}`}
              className="brand-pill"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* MOST LOVED */}
      {mostLovedItems.length > 0 && (
        <section className="section home-curated-section">
          <div className="curated-header">
            <h2>MOST LOVED</h2>
            <Link to="/marketplace" className="curated-view-all">View All →</Link>
          </div>
          <div className="curated-grid">
            {mostLovedItems.map(renderProductCard)}
          </div>
        </section>
      )}

      {/* TESTIMONIALS CAROUSEL */}
      <section className="section testimonials-section">
        <h2>WHAT OUR THRIFTERS SAY</h2>
        <div className="testimonials-carousel">
          {[
            { quote: "Found a stunning Zara blazer for ₹800 — looks brand new! My go-to for affordable luxury.", name: "Priya S.", rating: 5 },
            { quote: "Sold 15 items in my first month. The process is so smooth, I cleared out half my closet!", name: "Ananya M.", rating: 5 },
            { quote: "Quality is always spot-on. Every piece I've bought has been exactly as described.", name: "Riya K.", rating: 4 },
            { quote: "Love that I'm helping the planet while looking fabulous. ReStyle changed how I shop forever.", name: "Meera D.", rating: 5 },
            { quote: "The packaging is beautiful and delivery is fast. Better experience than most new-fashion stores!", name: "Kavya R.", rating: 5 },
          ].map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">
                {Array.from({ length: 5 }, (_, si) => (
                  <span key={si} style={{ color: si < t.rating ? '#f59e0b' : '#d1d5db' }}>★</span>
                ))}
              </div>
              <p className="testimonial-quote">"{t.quote}"</p>
              <span className="testimonial-name">— {t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="impact-stats-banner">
        <div className="impact-stat">
          <span className="impact-number">300K+</span>
          <span className="impact-label">Clearouts</span>
        </div>
        <div className="impact-stat">
          <span className="impact-number">3M+</span>
          <span className="impact-label">Items Recirculated</span>
        </div>
        <div className="impact-stat">
          <span className="impact-number">₹2Cr+</span>
          <span className="impact-label">Earned by Sellers</span>
        </div>
      </section>

      {/* AS SEEN IN */}
      <section className="section as-seen-in-section">
        <h2>AS SEEN IN</h2>
        <div className="press-logos-row">
          {['Vogue India', 'Elle', 'Grazia', 'Forbes India', 'Femina'].map(name => (
            <div className="press-logo-tile" key={name}>{name}</div>
          ))}
        </div>
      </section>

      {/* MARKETPLACE CTA */}
      <div className="home-marketplace-cta">
        <div>
          <h2>Browse the Marketplace</h2>
          <p>Discover hundreds of pre-loved pieces from real sellers — filter by size, brand & condition.</p>
        </div>
        <Link to="/marketplace" className="home-cta-btn">Shop Now →</Link>
      </div>

      {/* CLOSET SECTION */}
      <section className="closet-section">
        <div className="closet-with-glass-container">
          <div className="glass-cards-column glass-cards-left">
            <div className={`glass-card ${hoveredCard === 'add-clothes' ? 'glass-card-visible' : 'glass-card-hidden'}`}>
              <h3>Snap it. Upload it. Own it.</h3>
              <p>Turn your wardrobe into a digital space where every top, dress, and "I forgot I had this?!" moment lives.</p>
              <blockquote className="glass-card-quote">"No more 'I have nothing to wear' drama."</blockquote>
            </div>
            <div className={`glass-card ${hoveredCard === 'create-idea' ? 'glass-card-visible' : 'glass-card-hidden'}`}>
              <h3>AI Stylist</h3>
              <p>Get cute, mood-based outfit suggestions from your own clothes for any vibe or occasion.</p>
              <blockquote className="glass-card-quote">"Your personal AI fashion assistant."</blockquote>
            </div>
          </div>
          <div className="closet-wrapper">
            <div className="closet-card">
              <h4>CLOSET</h4>
              <Link to="/wardrobe" className="closet-action add-clothes"
                onMouseEnter={() => setHoveredCard('add-clothes')}
                onMouseLeave={() => setHoveredCard(null)}>
                <i className="fa-solid fa-shirt"></i> Add Clothes
              </Link>
            </div>
            <div className="closet-card">
              <h4>OUTFIT</h4>
              <Link to="/ai-stylist" className="closet-action action-normal"
                onMouseEnter={() => setHoveredCard('create-idea')}
                onMouseLeave={() => setHoveredCard(null)}>
                <i className="fa-solid fa-wand-magic-sparkles"></i> Create Idea
              </Link>
              <Link to="/wardrobe" className="closet-action action-normal"
                onMouseEnter={() => setHoveredCard('schedule-ootd')}
                onMouseLeave={() => setHoveredCard(null)}>
                <i className="fa-solid fa-calendar-days"></i> Schedule OOTD
              </Link>
            </div>
            <div className="closet-card">
              <h4>PRELOVED</h4>
              <Link to="/clearout" className="closet-action action-normal"
                onMouseEnter={() => setHoveredCard('sell-item')}
                onMouseLeave={() => setHoveredCard(null)}>
                <i className="fa-solid fa-bag-shopping"></i> Sell an Item
              </Link>
            </div>
          </div>
          <div className="glass-cards-column glass-cards-right">
            <div className={`glass-card ${hoveredCard === 'schedule-ootd' ? 'glass-card-visible' : 'glass-card-hidden'}`}>
              <h3>Plan Your Slay</h3>
              <p>Plan your outfits ahead so mornings feel calm, not chaotic. Step out knowing the vibe is handled.</p>
              <blockquote className="glass-card-quote">"Wake up. Get dressed. Glow."</blockquote>
            </div>
            <div className={`glass-card ${hoveredCard === 'sell-item' ? 'glass-card-visible' : 'glass-card-hidden'}`}>
              <h3>Closet Clean Girl Move</h3>
              <p>That dress you wore once? She deserves a second life. List directly from your closet.</p>
              <blockquote className="glass-card-quote">"Declutter your closet. Upgrade your wallet."</blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section why-choose-section">
        <h2>WHY CHOOSE ReStyle?</h2>
        <div className="why-choose-grid">
          <div className="why-card">
            <div className="why-card-icon">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <h3>Quality Assured</h3>
            <p>Every item is inspected and verified before it goes live on our platform.</p>
          </div>
          <div className="why-card">
            <div className="why-card-icon">
              <i className="fa-solid fa-hand-sparkles"></i>
            </div>
            <h3>Hassle Free</h3>
            <p>We handle photos, pricing, and shipping — you just sit back and earn.</p>
          </div>
          <div className="why-card">
            <div className="why-card-icon">
              <i className="fa-solid fa-leaf"></i>
            </div>
            <h3>Eco Friendly</h3>
            <p>Give clothes a second life and help reduce fashion's impact on the planet.</p>
          </div>
        </div>
      </section>

      {/* SERVICE BAR */}
      <div className="service-info">
        <div className="service-item">
          <i className="fa-solid fa-rotate-left"></i>
          <span>Easy 30 day returns</span>
        </div>
        <div className="divider"></div>
        <div className="service-item">
          <i className="fa-solid fa-truck"></i>
          <span>Express delivery available</span>
        </div>
        <div className="divider"></div>
        <div className="service-item">
          <i className="fa-solid fa-shield-halved"></i>
          <span>Every item is quality checked</span>
        </div>
      </div>

      {/* TESTIMONIAL */}
      <section className="testimonial">
        <div className="testimonial-inner">
          <i className="fa-solid fa-quote-left testimonial-quote-icon"></i>
          <p>"Amazing quality and super easy shopping experience. Found my favourite jacket for half the price!"</p>
          <span className="testimonial-author">— Priya, Mumbai</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">ReStyle</span>
            <p>India's favourite pre-loved fashion marketplace. Sustainable, stylish, affordable.</p>
          </div>
          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Shop</h4>
              <Link to="/marketplace?gender=women">Women</Link>
              <Link to="/marketplace?gender=men">Men</Link>
              <Link to="/marketplace">All Items</Link>
            </div>
            <div className="footer-col">
              <h4>Sell</h4>
              <Link to="/sell">List an Item</Link>
              <Link to="/clearout">Clear Out</Link>
              <Link to="/dashboard">Dashboard</Link>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <a href="#">Help Centre</a>
              <a href="#">Contact Us</a>
              <a href="#">Shipping Info</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 ReStyle — For Educational Use</p>
        </div>
      </footer>
    </>
  );
};

export default Home;
