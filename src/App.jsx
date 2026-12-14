import { useState } from 'react';
import { initialProducts } from './data.js';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';

export default function App() {
  // STATE: products added to the cart are stored here.
  const [cartItems, setCartItems] = useState([]);

  // Add a product, or increase its quantity if it is already in the cart.
  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  };

  // Increase or decrease the quantity of a cart item.
  const changeQuantity = (productId, amount) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove a product from the cart completely.
  const removeFromCart = (productId) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  };

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">REACT JS PRACTICE PROJECT</p>
          <h1>Shopping Cart</h1>
          <p className="subtitle">A simple shopping cart built with React State and Props.</p>
        </div>
        <div className="cart-counter" aria-label={`${totalItems} items in cart`}>
          <span className="cart-counter-icon">🛒</span>
          <span className="counter-number">{totalItems}</span>
          <span className="counter-label">Items</span>
        </div>
      </header>

      <div className="content-grid">
        <section className="panel products-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">AVAILABLE ITEMS</p>
              <h2>Products</h2>
            </div>
            <span className="small-count">{initialProducts.length} products</span>
          </div>
          {/* PROPS: products and addToCart are passed from App to ProductList. */}
          <ProductList products={initialProducts} onAddToCart={addToCart} />
        </section>

        <section className="panel cart-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">YOUR SELECTION</p>
              <h2>Cart <span className="heading-count">({totalItems})</span></h2>
            </div>
            <span className="cart-heading-icon">🛍️</span>
          </div>
          {/* PROPS: cart data and cart event handlers are passed to Cart. */}
          <Cart
            items={cartItems}
            onChangeQuantity={changeQuantity}
            onRemove={removeFromCart}
            totalPrice={totalPrice}
          />
        </section>
      </div>
      <footer>Built with React <strong>useState</strong> and component <strong>props</strong>.</footer>
    </main>
  );
}
