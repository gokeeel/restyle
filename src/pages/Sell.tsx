import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { saveListing } from '../data/listings';

const CONDITIONS = ['Brand New', 'Like New', 'Good', 'Fair', 'Well Worn'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];
const ANGLES = ['Front', 'Back', 'Left Side', 'Right Side', 'Detail / Label'];
const CATEGORIES = ['Tops', 'Dresses', 'Jackets', 'Pants', 'Skirts', 'Accessories'];
const BRANDS = ['Zara', 'H&M', 'Mango', 'Uniqlo', 'Levi\'s', 'Topshop', 'Nike', 'Adidas', 'Other'];

const Sell = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<{ [key: string]: string | null }>({
    Front: null, Back: null, 'Left Side': null, 'Right Side': null, 'Detail / Label': null,
  });
  const [form, setForm] = useState({
    title: '', price: '', description: '',
    size: '', condition: '', category: '', brand: '',
    sellerName: '', sellerEmail: '', sellerPhone: '',
  });
  const [toast, setToast] = useState('');
  const inputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleImageUpload = (angle: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImages(prev => ({ ...prev, [angle]: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const uploadedCount = Object.values(images).filter(Boolean).length;
    if (uploadedCount < 2) { showToast('Please upload at least 2 images.'); return; }
    if (!form.title || !form.price || !form.condition || !form.size || !form.sellerName || !form.sellerEmail || !form.category) {
      showToast('Please fill in all required fields.'); return;
    }
    const listing = {
      id: `listing-${Date.now()}`,
      title: form.title,
      brand: form.brand || 'Other',
      category: form.category,
      size: form.size,
      condition: form.condition,
      price: parseFloat(form.price),
      description: form.description,
      images: {
        Front: images['Front'] || undefined,
        Back: images['Back'] || undefined,
        Side: images['Left Side'] || images['Right Side'] || undefined,
        Label: images['Detail / Label'] || undefined,
      },
      sellerName: form.sellerName,
      sellerEmail: form.sellerEmail,
      sellerPhone: form.sellerPhone,
      sellerRating: 5.0,
      sellerLocation: 'India',
      status: 'available' as const,
      createdAt: new Date().toISOString(),
      source: 'seller' as const,
    };
    saveListing(listing);
    showToast('Listing submitted successfully!');
    setTimeout(() => navigate('/marketplace'), 1500);
  };

  return (
    <>
      <Header />
      {toast && (
        <div className="toast-notification">
          <i className="fas fa-check-circle"></i> {toast}
        </div>
      )}

      <div className="sell-page">
        <div className="sell-header">
          <h1>List an Item</h1>
          <p>Fill in the details below to list your pre-loved piece on ReStyle.</p>
        </div>

        <form className="sell-form" onSubmit={handleSubmit}>

          {/* IMAGE UPLOAD */}
          <div className="sell-section">
            <h2>Photos <span className="sell-required">*</span></h2>
            <p className="sell-hint">Upload clear images from all angles. At least 2 required.</p>
            <div className="sell-image-grid">
              {ANGLES.map(angle => (
                <div
                  key={angle}
                  className={`sell-image-slot ${images[angle] ? 'has-image' : ''}`}
                  onClick={() => inputRefs.current[angle]?.click()}
                >
                  {images[angle]
                    ? <img src={images[angle]!} alt={angle} />
                    : (
                      <div className="sell-image-placeholder">
                        <i className="fa-solid fa-camera"></i>
                        <span>{angle}</span>
                      </div>
                    )
                  }
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    ref={el => { inputRefs.current[angle] = el; }}
                    onChange={e => handleImageUpload(angle, e)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ITEM DETAILS */}
          <div className="sell-section">
            <h2>Item Details</h2>
            <div className="sell-fields">
              <div className="sell-field">
                <label>Item Title <span className="sell-required">*</span></label>
                <input name="title" placeholder="e.g. Zara Floral Midi Dress" value={form.title} onChange={handleChange} />
              </div>
              <div className="sell-field">
                <label>Price (₹) <span className="sell-required">*</span></label>
                <input name="price" type="number" placeholder="0" min="0" value={form.price} onChange={handleChange} />
              </div>
              <div className="sell-field">
                <label>Category <span className="sell-required">*</span></label>
                <select name="category" value={form.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="sell-field">
                <label>Brand</label>
                <select name="brand" value={form.brand} onChange={handleChange}>
                  <option value="">Select brand</option>
                  {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="sell-field sell-field-full">
                <label>Description <span className="sell-required">*</span></label>
                <textarea name="description" rows={4} placeholder="Describe the item — fabric, fit, any flaws..." value={form.description} onChange={handleChange} />
              </div>
              <div className="sell-field">
                <label>Size <span className="sell-required">*</span></label>
                <select name="size" value={form.size} onChange={handleChange}>
                  <option value="">Select size</option>
                  {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="sell-field">
                <label>Condition <span className="sell-required">*</span></label>
                <select name="condition" value={form.condition} onChange={handleChange}>
                  <option value="">Select condition</option>
                  {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* SELLER DETAILS */}
          <div className="sell-section">
            <h2>Seller Details</h2>
            <div className="sell-fields">
              <div className="sell-field">
                <label>Full Name <span className="sell-required">*</span></label>
                <input name="sellerName" placeholder="Your name" value={form.sellerName} onChange={handleChange} />
              </div>
              <div className="sell-field">
                <label>Email <span className="sell-required">*</span></label>
                <input name="sellerEmail" type="email" placeholder="you@email.com" value={form.sellerEmail} onChange={handleChange} />
              </div>
              <div className="sell-field">
                <label>Phone (optional)</label>
                <input name="sellerPhone" type="tel" placeholder="+44 000 000 0000" value={form.sellerPhone} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="sell-submit">
            <button type="submit" className="order-btn">Submit Listing</button>
          </div>

        </form>
      </div>
    </>
  );
};

export default Sell;
