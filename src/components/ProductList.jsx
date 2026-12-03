import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/CartSlice.jsx';

function plantIllustration(color, shape) {
  const leaves = shape === 'succulent'
    ? '<path d="M80 96 Q39 47 80 35 Q121 47 80 96 M80 96 Q25 70 31 105 Q55 123 80 96 M80 96 Q135 70 129 105 Q105 123 80 96" />'
    : shape === 'herb'
      ? '<path d="M80 105 V43 M80 82 Q31 37 29 64 Q39 83 80 82 M80 66 Q127 22 132 51 Q119 72 80 66 M80 98 Q39 64 38 91 Q55 105 80 98 M80 91 Q119 55 124 83 Q107 100 80 91" />'
      : '<path d="M80 108 V36 M80 83 Q30 8 24 48 Q31 78 80 83 M80 66 Q131 4 137 42 Q132 73 80 66 M80 100 Q33 58 27 87 Q38 106 80 100 M80 91 Q127 50 134 80 Q119 104 80 91" />';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <rect width="160" height="160" rx="20" fill="#f1f3e9"/>
    <circle cx="80" cy="67" r="51" fill="#e1eadc"/>
    <g fill="${color}" stroke="#376248" stroke-width="3" stroke-linejoin="round">${leaves}</g>
    <path d="M59 105h42l-7 38H66z" fill="#b17650"/>
    <path d="M56 105h48v8H56z" fill="#955c3d"/>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function plant(name, cost, color, shape) {
  return { name, cost, image: plantIllustration(color, shape) };
}

export const plantsArray = [
  {
    category: 'Indoor Favorites',
    plants: [
      plant('Monstera Deliciosa', 25, '#4f9c62', 'leaf'),
      plant('Peace Lily', 22, '#6aa86f', 'leaf'),
      plant('Snake Plant', 19, '#629b5c', 'leaf'),
      plant('Golden Pothos', 16, '#86ad55', 'leaf'),
      plant('Rubber Plant', 28, '#397747', 'leaf'),
      plant('Bird of Paradise', 34, '#50975c', 'leaf'),
    ],
  },
  {
    category: 'Fresh Herbs',
    plants: [
      plant('Sweet Basil', 9, '#60a555', 'herb'),
      plant('Peppermint', 8, '#4c9d6e', 'herb'),
      plant('Rosemary', 10, '#568b66', 'herb'),
      plant('English Thyme', 8, '#789d55', 'herb'),
      plant('Flat-Leaf Parsley', 8, '#5da265', 'herb'),
      plant('Oregano', 9, '#72945c', 'herb'),
    ],
  },
  {
    category: 'Easy-Care Succulents',
    plants: [
      plant('Aloe Vera', 14, '#6ba47c', 'succulent'),
      plant('Jade Plant', 15, '#6eaa76', 'succulent'),
      plant('Echeveria', 13, '#83aa91', 'succulent'),
      plant('Haworthia', 12, '#5b916b', 'succulent'),
      plant('Zebra Cactus', 14, '#619980', 'succulent'),
      plant('String of Pearls', 17, '#72a98b', 'succulent'),
    ],
  },
];

export function Navbar({ onHome, onPlants, onCart }) {
  const cartItems = useSelector((state) => state.cart.items);
  const calculateTotalQuantity = () =>
    cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <button className="brand" onClick={onHome}>Paradise Nursery</button>
      <div className="nav-links">
        <button onClick={onHome}>Home</button>
        <button onClick={onPlants}>Plants</button>
        <button onClick={onCart} className="cart-nav" aria-label={`Cart, ${calculateTotalQuantity()} items`}>
          <span aria-hidden="true">🛒</span> Cart
          <span className="cart-quantity-count">{calculateTotalQuantity()}</span>
        </button>
      </div>
    </nav>
  );
}

export default function ProductList({ onHome, onPlants, onCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const addedToCart = Object.fromEntries(cartItems.map((item) => [item.name, true]));
  const handleAddToCart = (product) => dispatch(addItem(product));

  return (
    <>
      <Navbar onHome={onHome} onPlants={onPlants} onCart={onCart} />
      <main className="shop-page">
        <div className="shop-heading">
          <p className="eyebrow">THE PLANT COLLECTION</p>
          <h1>Find your new favorite green companion</h1>
        </div>
        {plantsArray.map((category) => (
          <section className="category" key={category.category}>
            <h2>{category.category}</h2>
            <div className="product-list">
              {category.plants.map((plant) => (
                <article className="plant-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <h3>{plant.name}</h3>
                  <p className="price">${plant.cost.toFixed(2)}</p>
                  <button
                    onClick={() => handleAddToCart(plant)}
                    disabled={Boolean(addedToCart[plant.name])}
                  >
                    {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
