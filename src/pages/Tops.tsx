import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

const products = [
  { id: 101, name: 'Christian Siriano Top', size: 'L', price: 1800, badge: 'NEW IN', image: 'https://i.pinimg.com/1200x/2d/60/75/2d6075fca914f5ed7fdbd5ea838d8ef2.jpg' },
  { id: 102, name: 'Nike Loungewear', size: 'M', price: 399, badge: 'VERIFIED', image: 'https://i.pinimg.com/736x/0a/24/83/0a24832a85b4aa488b9769baf266574a.jpg' },
  { id: 103, name: 'All Access Loungewear', size: 'XS', price: 400, badge: '', image: 'https://i.pinimg.com/1200x/ca/25/cd/ca25cda8dfc99ec31f67e760ea64b851.jpg' },
  { id: 104, name: 'Monsoon Top', size: 'UK 18', price: 112, badge: 'NEW IN', image: 'https://i.pinimg.com/736x/7e/94/e8/7e94e8c7d67c63df5c03c9e6c970fe9d.jpg' },
  { id: 105, name: 'Fat Face Blouse', size: 'UK 10', price: 1280, badge: '', image: 'https://i.pinimg.com/736x/55/a4/21/55a421b230cef9e8a66fef991574f129.jpg' },
  { id: 106, name: 'Zara Casual Top', size: 'M', price: 990, badge: 'VERIFIED', image: 'https://i.pinimg.com/736x/86/34/df/8634df4fa2e459d19f245efdc046a82a.jpg' },
];

const Tops = () => {
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const toggleSort = () => setSortOpen(!sortOpen);
  const applySort = (type: string) => { alert('Sort applied: ' + type); setSortOpen(false); };
  const openFilter = () => setFilterOpen(true);
  const closeFilter = () => setFilterOpen(false);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const icon = e.currentTarget as HTMLElement;
    icon.classList.toggle('active');
    icon.classList.toggle('fa-solid');
    icon.classList.toggle('fa-regular');
  };

  const handleAddToBag = (e: React.MouseEvent, product: typeof products[0]) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      sku: `RST-${product.id}`,
      price: product.price,
      image: product.image,
      inStock: true,
      size: product.size,
    });
    setAddedIds(prev => [...prev, product.id]);
    setTimeout(() => setAddedIds(prev => prev.filter(id => id !== product.id)), 2500);
  };

  const openProduct = () => navigate('/product');

  return (
    <>
      <Header />

      {addedIds.length > 0 && (
        <div className="toast-notification">
          <i className="fa-solid fa-circle-check"></i> Added to bag
        </div>
      )}

      <div className="page">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <a href="/">Women</a> &gt; Tops
        </div>

        <h1>Shop Secondhand Women's Tops</h1>
        <p className="desc">
          Dress it up. Dress it down. From everyday basics to statement pieces.
          Shop pre-loved women's tops.
        </p>

        {/* Filters */}
        <div className="filters">
          <div className="search-box">
            <input type="text" placeholder="Search the collection" />
            <button><i className="fa-solid fa-magnifying-glass"></i></button>
          </div>

          <div className="sort-wrapper">
            <button className="sort-btn" onClick={toggleSort}>
              SORT <i className="fa-solid fa-chevron-down"></i>
            </button>

            <div className={`sort-dropdown ${sortOpen ? 'show' : ''}`}>
              <div onClick={() => applySort('recommended')}>RECOMMENDED</div>
              <div onClick={() => applySort('newest')}>NEWEST</div>
              <div onClick={() => applySort('low-high')}>PRICE (LOW TO HIGH)</div>
              <div onClick={() => applySort('high-low')}>PRICE (HIGH TO LOW)</div>
            </div>
          </div>

          <button className="filter-btn" onClick={openFilter}>
            FILTER <i className="fa-solid fa-sliders"></i>
          </button>

          <div className="toggle">
            <input type="checkbox" defaultChecked /> Pre-loved
          </div>

          <div className="toggle">
            <input type="checkbox" /> Brand new
          </div>
        </div>

        <div className="count">8 items found</div>

        {/* PRODUCTS */}
        <div className="products">
          {products.map(product => (
            <div className="product" key={product.id} onClick={openProduct}>
              {product.badge && <span className="badge">{product.badge}</span>}
              <img src={product.image} alt={product.name} />
              <h4>{product.name}</h4>
              <p>Size {product.size}</p>
              <div className="price">₹{product.price}</div>
              <div className="wishlist">
                <i className="fa-regular fa-heart wishlist-icon" onClick={toggleWishlist}></i>
              </div>
              <button
                className="add-bag-btn"
                onClick={(e) => handleAddToBag(e, product)}
              >
                {addedIds.includes(product.id) ? '✓ Added' : '+ Add to Bag'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Panel */}
      <div className={`filter-overlay ${filterOpen ? 'show' : ''}`} onClick={closeFilter}></div>

      <div className={`filter-panel ${filterOpen ? 'open' : ''}`}>
        <div className="filter-header">
          <h3>Filter By</h3>
          <i className="fa-solid fa-xmark" onClick={closeFilter}></i>
        </div>

        <div className="filter-item">Size</div>
        <div className="filter-item">Category</div>
        <div className="filter-item">Style</div>
        <div className="filter-item">Brand</div>
        <div className="filter-item">Brand Type</div>
        <div className="filter-item">Colour</div>
        <div className="filter-item">Condition</div>
        <div className="filter-item">Material</div>
        <div className="filter-item">Tags Attached</div>

        <button className="filter-apply" onClick={closeFilter}>VIEW ITEMS</button>
      </div>
    </>
  );
};

export default Tops;
