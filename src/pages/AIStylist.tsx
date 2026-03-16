import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AIStylist = () => {
  const navigate = useNavigate();
  const [currentTopIndex, setCurrentTopIndex] = useState(0);
  const [currentBottomIndex, setCurrentBottomIndex] = useState(0);

  // Sample wardrobe items - tops
  const tops = [
    "https://i.pinimg.com/736x/8e/06/fe/8e06fedd9f92e83b0901812c03b1dd83.jpg",
    "https://i.pinimg.com/1200x/a6/84/89/a684897fc592bd30f76626a4406d6aba.jpg",
    "https://i.pinimg.com/736x/9e/89/ad/9e89ad8075b8f24357adb71c7a901d09.jpg",
    "https://i.pinimg.com/736x/55/a4/21/55a421b230cef9e8a66fef991574f129.jpg",
    "https://i.pinimg.com/736x/86/34/df/8634df4fa2e459d19f245efdc046a82a.jpg"
  ];

  // Sample wardrobe items - bottoms
  const bottoms = [
    "https://i.pinimg.com/1200x/23/d2/17/23d217e3397d6dba6e1e441dfda973a0.jpg",
    "https://i.pinimg.com/736x/b5/61/80/b561809a3150c1952f57730d8774d622.jpg",
    "https://i.pinimg.com/736x/1b/7f/6c/1b7f6ce41319b52ccebe58d95f103a21.jpg",
    "https://i.pinimg.com/1200x/25/2a/0d/252a0d87c71ed4b187dd7d3451447e51.jpg"
  ];

  // Model image
  const modelImage = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400";

  const prevTop = () => {
    setCurrentTopIndex((prev) => (prev - 1 + tops.length) % tops.length);
  };

  const nextTop = () => {
    setCurrentTopIndex((prev) => (prev + 1) % tops.length);
  };

  const prevBottom = () => {
    setCurrentBottomIndex((prev) => (prev - 1 + bottoms.length) % bottoms.length);
  };

  const nextBottom = () => {
    setCurrentBottomIndex((prev) => (prev + 1) % bottoms.length);
  };

  const randomOutfit = () => {
    setCurrentTopIndex(Math.floor(Math.random() * tops.length));
    setCurrentBottomIndex(Math.floor(Math.random() * bottoms.length));
  };

  const selectOutfit = () => {
    alert('Outfit selected! Top: ' + (currentTopIndex + 1) + ', Bottom: ' + (currentBottomIndex + 1));
  };

  const handleNanoBanality = () => {
    alert('Nano Banality feature coming soon!');
  };

  const handleOutfitTransfer = () => {
    navigate('/virtual-tryon');
  };

  return (
    <div className="win95-container">
      {/* Menu Bar */}
      <div className="win95-menubar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>

      {/* Main Content */}
      <div className="win95-content">
        {/* Left Panel */}
        <div className="win95-left-panel">
          {/* Tops Section */}
          <div className="win95-item-display">
            <button className="win95-nav-btn" onClick={prevTop}>◄</button>
            <div className="win95-item-box">
              <img src={tops[currentTopIndex]} alt="Top" />
            </div>
            <button className="win95-nav-btn" onClick={nextTop}>►</button>
          </div>

          {/* Bottoms Section */}
          <div className="win95-item-display">
            <button className="win95-nav-btn" onClick={prevBottom}>◄</button>
            <div className="win95-item-box">
              <img src={bottoms[currentBottomIndex]} alt="Bottom" />
            </div>
            <button className="win95-nav-btn" onClick={nextBottom}>►</button>
          </div>

          {/* Action Buttons */}
          <div className="win95-button-row">
            <button className="win95-button" onClick={randomOutfit}>Random</button>
            <button className="win95-button" onClick={selectOutfit}>Select</button>
          </div>
          <div className="win95-button-row">
            <button className="win95-button" onClick={handleNanoBanality}>Nano Banality</button>
            <button className="win95-button" onClick={handleOutfitTransfer}>Outfit Transfer</button>
          </div>
        </div>

        {/* Center Divider */}
        <div className="win95-divider">
          {/* Folder Icon */}
          <div className="win95-folder-center">
            <i className="fa-solid fa-folder" style={{fontSize: '36px', color: '#ffd700'}}></i>
          </div>
        </div>

        {/* Right Panel - Model Preview */}
        <div className="win95-right-panel">
          <div className="win95-model-box">
            {/* Blank - ready for model image */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStylist;
