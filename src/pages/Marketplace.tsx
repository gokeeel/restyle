import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { getListings } from '../data/listings';
import type { Listing } from '../data/listings';
import { useWishlist } from '../context/WishlistContext';

const CATEGORIES = ['All', 'Tops', 'Dresses', 'Jackets', 'Pants', 'Skirts', 'Accessories'];
const SIZES = ['All', 'XS', 'S', 'M', 'L', 'XL', 'One Size'];
const CONDITIONS = ['All', 'Brand New', 'Like New', 'Good', 'Fair'];
const COLORS = ['All', 'Black', 'White', 'Blue', 'Pink', 'Beige', 'Navy', 'Multicolor'];
const GENDERS = ['All', 'Women', 'Men'];
const ITEMS_PER_PAGE = 12;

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

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const Marketplace = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [category, setCategory] = useState('All');
  const [size, setSize] = useState('All');
  const [condition, setCondition] = useState('All');
  const [color, setColor] = useState('All');
  const [gender, setGender] = useState('All');
  const [priceMax, setPriceMax] = useState(5000);
  const [searchQ, setSearchQ] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    setListings(getListings());
    const q = searchParams.get('q');
    if (q) setSearchQ(q);
    const g = searchParams.get('gender');
    if (g) setGender(g === 'women' ? 'Women' : g === 'men' ? 'Men' : 'All');
    const cat = searchParams.get('category');
    if (cat) setCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [category, size, condition, color, gender, priceMax, searchQ, sortBy]);

  const filtered = listings
    .filter(l => {
      if (l.status === 'sold') return false;
      if (category !== 'All' && l.category !== category) return false;
      if (size !== 'All' && l.size !== size) return false;
      if (condition !== 'All' && l.condition !== condition) return false;
      if (color !== 'All' && l.color !== color) return false;
      if (gender !== 'All') {
        const g = gender.toLowerCase() as 'women' | 'men';
        if (l.gender && l.gender !== g && l.gender !== 'unisex') return false;
      }
      if (l.price > priceMax) return false;
      if (searchQ && !l.title.toLowerCase().includes(searchQ.toLowerCase()) &&
          !l.brand.toLowerCase().includes(searchQ.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const clearFilters = () => {
    setCategory('All');
    setSize('All');
    setCondition('All');
    setColor('All');
    setGender('All');
    setPriceMax(5000);
    setSearchQ('');
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const hasFilters = category !== 'All' || size !== 'All' || condition !== 'All' ||
    color !== 'All' || gender !== 'All' || priceMax < 5000 || searchQ !== '';

  return (
    <>
      <Header />

      <div className="mkt-page">
        <div className="mkt-top-bar">
          <div className="mkt-breadcrumb">
            <Link to="/">Home</Link> / <span>Marketplace</span>
          </div>
          <h1 className="mkt-title">Browse Marketplace</h1>

          <div className="mkt-toolbar">
            <p className="mkt-item-count">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>
            <div className="mkt-toolbar-right">
              <select
                className="mkt-sort-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortOption)}
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price ↑</option>
                <option value="price-desc">Price ↓</option>
              </select>
              <button className="mkt-filter-toggle" onClick={() => setShowFilters(!showFilters)}>
                <i className="fa-solid fa-sliders"></i> Filters {hasFilters && <span className="filter-dot"></span>}
              </button>
            </div>
          </div>
        </div>

        <div className="mkt-layout">
          <aside className={`mkt-filters ${showFilters ? 'open' : ''}`}>
            <div className="filters-header">
              <h3>Filters</h3>
              {hasFilters && (
                <button className="clear-filters-btn" onClick={clearFilters}>Clear all</button>
              )}
            </div>

            <div className="filter-group">
              <h4>Gender</h4>
              {GENDERS.map(g => (
                <label key={g} className={`filter-option ${gender === g ? 'selected' : ''}`}>
                  <input type="radio" name="gender" checked={gender === g}
                    onChange={() => setGender(g)} />
                  {g}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Category</h4>
              {CATEGORIES.map(cat => (
                <label key={cat} className={`filter-option ${category === cat ? 'selected' : ''}`}>
                  <input type="radio" name="category" checked={category === cat}
                    onChange={() => setCategory(cat)} />
                  {cat}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Size</h4>
              <div className="size-pills">
                {SIZES.map(s => (
                  <button key={s} className={`size-pill ${size === s ? 'active' : ''}`}
                    onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h4>Condition</h4>
              {CONDITIONS.map(c => (
                <label key={c} className={`filter-option ${condition === c ? 'selected' : ''}`}>
                  <input type="radio" name="condition" checked={condition === c}
                    onChange={() => setCondition(c)} />
                  {c}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="price-range-row">
                <span>₹0</span>
                <span>₹{priceMax.toLocaleString()}</span>
              </div>
              <input type="range" min={0} max={5000} step={100} value={priceMax}
                onChange={e => setPriceMax(Number(e.target.value))}
                className="price-slider" />
            </div>

            <div className="filter-group">
              <h4>Color</h4>
              <div className="color-pills">
                {COLORS.map(c => (
                  <button key={c} className={`color-pill ${color === c ? 'active' : ''}`}
                    onClick={() => setColor(c)}>{c}</button>
                ))}
              </div>
            </div>
          </aside>

          <main className="mkt-grid-area">
            {searchQ && (
              <div className="search-result-tag">
                Results for "<strong>{searchQ}</strong>"
                <button onClick={() => setSearchQ('')}>✕</button>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="mkt-empty">
                <i className="fa-solid fa-bag-shopping"></i>
                <p>No items match your filters.</p>
                <button className="clear-filters-btn-lg" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <>
                <div className="mkt-grid">
                  {visibleItems.map(item => (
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
                        <span className="quality-checked-badge">✓ Quality Checked</span>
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
                          <span className="product-card-color-dot" title={item.color}></span>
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
                {hasMore && (
                  <div className="mkt-load-more-wrap">
                    <button className="mkt-load-more-btn" onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}>
                      Load More ({filtered.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </>
  );
};

export default Marketplace;
