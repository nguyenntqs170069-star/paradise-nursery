import { useState } from 'react';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';

export default function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
    setShowCart(false);
  };
  const handleHomeClick = () => {
    setShowProductList(false);
    setShowCart(false);
  };
  const handlePlantsClick = () => {
    setShowProductList(true);
    setShowCart(false);
  };
  const handleCartClick = () => {
    setShowProductList(true);
    setShowCart(true);
  };

  if (showCart) {
    return (
      <CartItem
        onHome={handleHomeClick}
        onPlants={handlePlantsClick}
        onCart={handleCartClick}
      />
    );
  }

  if (showProductList) {
    return (
      <ProductList
        onHome={handleHomeClick}
        onPlants={handlePlantsClick}
        onCart={handleCartClick}
      />
    );
  }

  return (
    <main className="landing-page">
      <div className="landing-overlay">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">PLANTS FOR EVERY SPACE</p>
          <h1 id="hero-title">Welcome to Paradise Nursery</h1>
          <p>Discover your next favorite plant and bring the outdoors in.</p>
          <button className="get-started-button" onClick={handleGetStartedClick}>
            Get Started
          </button>
        </section>
        <AboutUs />
      </div>
    </main>
  );
}
