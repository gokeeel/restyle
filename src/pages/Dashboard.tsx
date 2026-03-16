import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { getUserListings, deleteListing, updateListing } from '../data/listings';
import type { Listing } from '../data/listings';

type Tab = 'listings' | 'sold' | 'orders' | 'earnings';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [tab, setTab] = useState<Tab>('listings');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('restyleCurrentUser');
    if (!user) { navigate('/login'); return; }
    setCurrentUser(JSON.parse(user));
    setListings(getUserListings());
  }, [navigate]);

  const refresh = () => setListings(getUserListings());

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this listing?')) {
      deleteListing(id);
      refresh();
    }
  };

  const handleSavePrice = (id: string) => {
    const price = parseFloat(editPrice);
    if (!isNaN(price) && price > 0) {
      updateListing(id, { price });
      refresh();
    }
    setEditingId(null);
  };

  const available = listings.filter(l => l.status === 'available');
  const sold = listings.filter(l => l.status === 'sold');
  const earnings = sold.reduce((sum, l) => sum + l.price, 0);

  if (!currentUser) return null;

  return (
    <>
      <Header />

      <div className="dash-page">
        <div className="dash-header">
          <h1>Seller Dashboard</h1>
          <p>Manage your listings and track your sales</p>
          <Link to="/sell" className="dash-list-btn">
            <i className="fa-solid fa-plus"></i> List a New Item
          </Link>
        </div>

        <div className="dash-stats">
          <div className="dash-stat">
            <span className="dash-stat-value">{available.length}</span>
            <span className="dash-stat-label">Active Listings</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-value">{sold.length}</span>
            <span className="dash-stat-label">Items Sold</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-value">{listings.length}</span>
            <span className="dash-stat-label">Total Listed</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-value">₹{earnings.toLocaleString()}</span>
            <span className="dash-stat-label">Total Earnings</span>
          </div>
        </div>

        <div className="dash-tabs">
          {(['listings', 'sold', 'orders', 'earnings'] as Tab[]).map(t => (
            <button key={t} className={`dash-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}>
              {t === 'listings' ? 'My Listings' :
               t === 'sold' ? 'Items Sold' :
               t === 'orders' ? 'Orders Received' : 'Earnings'}
            </button>
          ))}
        </div>

        <div className="dash-content">
          {tab === 'listings' && (
            <>
              {available.length === 0 ? (
                <div className="dash-empty">
                  <i className="fa-solid fa-tag"></i>
                  <p>You have no active listings.</p>
                  <Link to="/sell" className="dash-list-btn">List your first item</Link>
                </div>
              ) : (
                <div className="dash-listings">
                  {available.map(item => (
                    <div className="dash-listing-card" key={item.id}>
                      <img
                        src={item.images.Front || Object.values(item.images)[0] || ''}
                        alt={item.title}
                        className="dash-listing-img"
                      />
                      <div className="dash-listing-info">
                        <h3>{item.title}</h3>
                        <p>{item.brand} · Size {item.size} · {item.condition}</p>
                        {editingId === item.id ? (
                          <div className="dash-edit-price">
                            <span>₹</span>
                            <input
                              type="number"
                              value={editPrice}
                              onChange={e => setEditPrice(e.target.value)}
                              className="price-edit-input"
                            />
                            <button className="dash-save-btn" onClick={() => handleSavePrice(item.id)}>Save</button>
                            <button className="dash-cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                          </div>
                        ) : (
                          <p className="dash-listing-price">₹{item.price.toLocaleString()}</p>
                        )}
                      </div>
                      <div className="dash-listing-status available">Available</div>
                      <div className="dash-listing-actions">
                        <button className="dash-action-btn edit"
                          onClick={() => { setEditingId(item.id); setEditPrice(String(item.price)); }}>
                          <i className="fa-solid fa-pen"></i> Edit Price
                        </button>
                        <button className="dash-action-btn delete" onClick={() => handleDelete(item.id)}>
                          <i className="fa-solid fa-trash"></i> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'sold' && (
            <>
              {sold.length === 0 ? (
                <div className="dash-empty">
                  <i className="fa-solid fa-circle-check"></i>
                  <p>No items sold yet. Keep listing!</p>
                </div>
              ) : (
                <div className="dash-listings">
                  {sold.map(item => (
                    <div className="dash-listing-card" key={item.id}>
                      <img
                        src={item.images.Front || Object.values(item.images)[0] || ''}
                        alt={item.title}
                        className="dash-listing-img"
                      />
                      <div className="dash-listing-info">
                        <h3>{item.title}</h3>
                        <p>{item.brand} · Size {item.size}</p>
                        <p className="dash-listing-price">₹{item.price.toLocaleString()}</p>
                      </div>
                      <div className="dash-listing-status sold">Sold</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'orders' && (
            <div className="dash-empty">
              <i className="fa-solid fa-box"></i>
              <p>No new orders. You'll be notified when someone buys your item.</p>
            </div>
          )}

          {tab === 'earnings' && (
            <div className="dash-earnings">
              <div className="earnings-summary">
                <div className="earnings-big">₹{earnings.toLocaleString()}</div>
                <p>Total earnings from {sold.length} sold item{sold.length !== 1 ? 's' : ''}</p>
              </div>
              {sold.length > 0 && (
                <div className="earnings-list">
                  {sold.map(item => (
                    <div className="earnings-row" key={item.id}>
                      <span>{item.title}</span>
                      <span className="earnings-amount">₹{item.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
