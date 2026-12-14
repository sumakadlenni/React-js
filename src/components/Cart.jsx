import CartItem from './CartItem.jsx';

// Cart receives cart items, callbacks and totalPrice as PROPS from App.jsx.
export default function Cart({ items, onChangeQuantity, onRemove, totalPrice }) {
  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add a product to see it here.</p>
      </div>
    );
  }

  return (
    <div className="cart-content">
      <div className="cart-items">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onChangeQuantity={onChangeQuantity}
            onRemove={onRemove}
          />
        ))}
      </div>
      <div className="cart-summary">
        <div className="total-row">
          <span>Total amount</span>
          <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
        </div>
        <button className="checkout-button" onClick={() => window.alert('Order placed successfully!')}>
          Proceed to Checkout <span>→</span>
        </button>
      </div>
    </div>
  );
}
