import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from '../redux/CartSlice.jsx';
import { Navbar } from './ProductList.jsx';

export default function CartItem({ onHome, onPlants, onCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const calculateTotalCost = (item) => item.quantity * item.cost;
  const calculateTotalAmount = () =>
    cartItems.reduce((sum, item) => sum + calculateTotalCost(item), 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };
  const handleDecrement = (item) => {
    if (item.quantity <= 1) {
      dispatch(removeItem(item.name));
    } else {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };
  const handleRemove = (item) => dispatch(removeItem(item.name));
  const handleCheckoutShopping = () => window.alert('Coming Soon!');
  const handleContinueShopping = () => onPlants();

  return (
    <>
      <Navbar onHome={onHome} onPlants={onPlants} onCart={onCart} />
      <main className="cart-page">
        <p className="eyebrow">YOUR GREEN SELECTION</p>
        <h1>Shopping Cart</h1>
        <p className="cart-total-amount">
          Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
        </p>
        {cartItems.length === 0 ? (
          <p>Your cart is empty. Add a plant to get started.</p>
        ) : (
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.name}>
                <img className="cart-item-image" src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h2 className="cart-item-name">{item.name}</h2>
                  <p className="cart-item-cost">Price: ${item.cost.toFixed(2)}</p>
                  <p>Each item total: ${calculateTotalCost(item).toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button onClick={() => handleDecrement(item)} aria-label={`Decrease ${item.name}`}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleIncrement(item)} aria-label={`Increase ${item.name}`}>+</button>
                  </div>
                  <button className="cart-item-delete" onClick={() => handleRemove(item)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
        <div className="cart-actions">
          <button onClick={handleContinueShopping}>Continue Shopping</button>
          <button onClick={handleCheckoutShopping}>Checkout</button>
        </div>
      </main>
    </>
  );
}
