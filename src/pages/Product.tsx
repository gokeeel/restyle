import { useState } from 'react';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

const Product = () => {
  const images = [
    "https://i.pinimg.com/736x/55/a4/21/55a421b230cef9e8a66fef991574f129.jpg",
    "https://i.pinimg.com/736x/86/34/df/8634df4fa2e459d19f245efdc046a82a.jpg",
    "https://i.pinimg.com/736x/7e/94/e8/7e94e8c7d67c63df5c03c9e6c970fe9d.jpg"
  ];

  const [current, setCurrent] = useState(0);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [toast, setToast] = useState(false);
  const { addToCart } = useCart();

  const showImage = (index: number) => setCurrent(index);
  const nextImage = () => setCurrent((current + 1) % images.length);
  const prevImage = () => setCurrent((current - 1 + images.length) % images.length);

  const addToBag = () => {
    addToCart({
      id: 1001,
      name: "Nobody's Child Top",
      sku: 'RST-1001',
      price: 1120,
      image: images[0],
      inStock: true,
      size: 'UK 12',
    });
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const toggleWishlist = () => setIsInWishlist(!isInWishlist);

  return (
    <>
      <Header />

      {/* Toast notification */}
      {toast && (
        <div className="toast-notification">
          <i className="fa-solid fa-circle-check"></i> Added to bag
        </div>
      )}

      <div className="container product-page">
        <div className="product-wrapper">
          <div className="image-gallery">
            <img id="mainImage" src={images[current]} alt="Product" />
            <div className="arrow left-arrow" onClick={prevImage}>
              <i className="fa-solid fa-chevron-left"></i>
            </div>
            <div className="arrow right-arrow" onClick={nextImage}>
              <i className="fa-solid fa-chevron-right"></i>
            </div>
            <div className="dots">
              {images.map((_, index) => (
                <span key={index} onClick={() => showImage(index)} className={current === index ? 'active' : ''}></span>
              ))}
            </div>
          </div>

          <div className="details">
            <h2>Nobody's Child Top</h2>
            <p>Size UK 12</p>
            <div className="price">₹1120</div>

            <div className="button-row">
              <button className="btn btn-primary" onClick={addToBag}>
                ADD TO BAG
              </button>
              <button className="btn wishlist-btn" onClick={toggleWishlist}>
                <i className={isInWishlist ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
                {isInWishlist ? ' REMOVE ITEM' : ' ADD TO WISHLIST'}
              </button>
            </div>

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

            <div className="info">
              <strong>DETAILS</strong>
              Colour: Brown<br />
              Condition: Good<br />
              Materials: Polyester, Elastane, Viscose
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
