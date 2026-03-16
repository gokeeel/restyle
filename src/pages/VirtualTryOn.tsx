import { useState } from 'react';
import Header from '../components/Header';

const VirtualTryOn = () => {
  const [userUploaded, setUserUploaded] = useState(false);
  const [uploadedOutfit, setUploadedOutfit] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');

  const handleUserImageUpload = () => {
    setUserUploaded(true);
  };

  const handleOutfitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedOutfit(URL.createObjectURL(e.target.files[0]));
    }
  };

  const tryOnUrl = (imageSrc: string) => {
    if (!userUploaded) {
      alert('Upload your photo first');
      return;
    }
    setPreviewImage(imageSrc);
    setModalOpen(true);
  };

  const tryUploadedOutfit = () => {
    if (!userUploaded || !uploadedOutfit) {
      alert('Upload both user photo and outfit');
      return;
    }
    setPreviewImage(uploadedOutfit);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <>
      <Header />

      <div className="section virtual-tryon-page">
        <h1 style={{textAlign: 'center'}}>Virtual Try-On</h1>
        <p style={{textAlign: 'center'}}>Upload your full body image and try outfits virtually</p>

        {/* HOW IT WORKS */}
        <div className="how-section">
          <h2 className="how-title">How It Works</h2>

          <div className="how-grid">
            <div className="how-card">
              <div className="how-icon">
                <i className="fa-solid fa-cloud-arrow-up"></i>
              </div>
              <h3>1. Upload</h3>
              <p>Upload a clear, full-body photo to get started.</p>
            </div>

            <div className="how-card">
              <div className="how-icon">
                <i className="fa-solid fa-shirt"></i>
              </div>
              <h3>2. Select</h3>
              <p>Choose outfits from your wardrobe or our store.</p>
            </div>

            <div className="how-card">
              <div className="how-icon">
                <i className="fa-solid fa-wand-magic-sparkles"></i>
              </div>
              <h3>3. Style</h3>
              <p>Our AI overlays clothes and shows your perfect look instantly.</p>
            </div>
          </div>
        </div>

        {/* USER IMAGE */}
        <div className="upload-box">
          <input type="file" onChange={handleUserImageUpload} />
          <br /><br />
          <p>{userUploaded ? 'Image uploaded ✓' : 'No image uploaded'}</p>
        </div>

        <h2 style={{textAlign: 'center'}}>Select Outfit</h2>

        <div className="outfit-grid">
          <div className="outfit-card">
            <img src="https://i.pinimg.com/736x/9e/89/ad/9e89ad8075b8f24357adb71c7a901d09.jpg" alt="Crop Top" />
            <button className="try-btn" onClick={() => tryOnUrl('https://i.pinimg.com/736x/9e/89/ad/9e89ad8075b8f24357adb71c7a901d09.jpg')}>
              Try Crop Top
            </button>
          </div>

          <div className="outfit-card">
            <img src="https://i.pinimg.com/736x/1b/7f/6c/1b7f6ce41319b52ccebe58d95f103a21.jpg" alt="Jeans" />
            <button className="try-btn" onClick={() => tryOnUrl('https://i.pinimg.com/736x/1b/7f/6c/1b7f6ce41319b52ccebe58d95f103a21.jpg')}>
              Try Jeans
            </button>
          </div>

          <div className="outfit-card">
            <img src="https://i.pinimg.com/1200x/25/2a/0d/252a0d87c71ed4b187dd7d3451447e51.jpg" alt="Dress" />
            <button className="try-btn" onClick={() => tryOnUrl('https://i.pinimg.com/1200x/25/2a/0d/252a0d87c71ed4b187dd7d3451447e51.jpg')}>
              Try Dress
            </button>
          </div>

          <div className="outfit-card">
            <img src="https://i.pinimg.com/1200x/a6/84/89/a684897fc592bd30f76626a4406d6aba.jpg" alt="Jacket" />
            <button className="try-btn" onClick={() => tryOnUrl('https://i.pinimg.com/1200x/a6/84/89/a684897fc592bd30f76626a4406d6aba.jpg')}>
              Try Jacket
            </button>
          </div>

          <div className="outfit-card">
            <img src="https://i.pinimg.com/736x/8e/06/fe/8e06fedd9f92e83b0901812c03b1dd83.jpg" alt="Sweatshirt" />
            <button className="try-btn" onClick={() => tryOnUrl('https://i.pinimg.com/736x/8e/06/fe/8e06fedd9f92e83b0901812c03b1dd83.jpg')}>
              Try Sweatshirt
            </button>
          </div>
        </div>

        {/* UPLOAD OUTFIT */}
        <div className="upload-outfit">
          <h3>Upload Your Own Outfit</h3>
          <br />
          <input type="file" onChange={handleOutfitUpload} />
          <br /><br />
          <button className="try-btn" onClick={tryUploadedOutfit}>
            Try Uploaded Outfit
          </button>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <span className="close" onClick={closeModal}>✖</span>
            <h3>Virtual Fit Preview</h3>
            <img src={previewImage} alt="Outfit Preview" />
          </div>
        </div>
      )}
    </>
  );
};

export default VirtualTryOn;
