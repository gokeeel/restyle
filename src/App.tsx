import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import Clearout from './pages/Clearout';
import Tops from './pages/Tops';
import Product from './pages/Product';
import ProductDetail from './pages/ProductDetail';
import Marketplace from './pages/Marketplace';
import Dashboard from './pages/Dashboard';
import VirtualTryOn from './pages/VirtualTryOn';
import Wardrobe from './pages/Wardrobe';
import AIStylist from './pages/AIStylist';
import AIStylistChat from './pages/AIStylistChat';
import Sell from './pages/Sell';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import './App.css';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/edit-profile" element={<EditProfile />} />
            <Route path="/clearout" element={<Clearout />} />
            <Route path="/tops" element={<Tops />} />
            <Route path="/product" element={<Product />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/virtual-tryon" element={<VirtualTryOn />} />
            <Route path="/wardrobe" element={<Wardrobe />} />
            <Route path="/ai-stylist" element={<AIStylist />} />
            <Route path="/ai-stylist-chat" element={<AIStylistChat />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/wishlist" element={<Wishlist />} />
          </Routes>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
