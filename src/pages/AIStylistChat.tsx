import { useState } from 'react';
import Header from '../components/Header';

const AIStylistChat = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hi! I\'m your AI stylist. How can I help you today?',
      images: []
    },
    {
      type: 'user',
      text: 'Show me some outfit ideas for summer',
      images: []
    },
    {
      type: 'bot',
      text: 'Here are some great summer outfit options for you!',
      images: [
        'https://i.pinimg.com/736x/9e/89/ad/9e89ad8075b8f24357adb71c7a901d09.jpg',
        'https://i.pinimg.com/1200x/a6/84/89/a684897fc592bd30f76626a4406d6aba.jpg'
      ]
    },
    {
      type: 'user',
      text: 'Does this item suit me?',
      images: []
    },
    {
      type: 'bot',
      text: '90% perfect match!\n\nThe color and fit look great on you',
      images: []
    },
    {
      type: 'user',
      text: 'Thanks!',
      images: []
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const handleSend = () => {
    if (inputText.trim()) {
      setMessages([...messages, {
        type: 'user',
        text: inputText,
        images: []
      }]);
      setInputText('');

      // Show popup and simulate bot response
      setTimeout(() => {
        setShowPopup(true);
        setTimeout(() => {
          setMessages(prev => [...prev, {
            type: 'bot',
            text: 'I can help you with that! Let me find some options for you.',
            images: []
          }]);
          setTimeout(() => setShowPopup(false), 5000);
        }, 500);
      }, 1000);
    }
  };

  return (
    <>
      <Header />
      
      <div className="chat-container">
        {/* Chatbot Popup */}
        {showPopup && (
          <div className="chatbot-popup">
            <img src="/chatbot.png" alt="AI Stylist" />
          </div>
        )}

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.type}`}>
              <div className="message-content">
                {msg.images.length > 0 && (
                  <div className="message-images">
                    {msg.images.map((img, i) => (
                      <div key={i} className="message-image">
                        <img src={img} alt={`Outfit ${i + 1}`} />
                      </div>
                    ))}
                  </div>
                )}
                {msg.text && (
                  <div className="message-bubble">
                    {msg.text}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="chat-input">
          <input
            type="text"
            placeholder="Ask me anything about style..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend}>
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </>
  );
};

export default AIStylistChat;
