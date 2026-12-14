// CartItem receives the selected item and event callbacks through PROPS.
export default function CartItem({ item, onChangeQuantity, onRemove }) {
  return (
    <article className="cart-item">
      <div className="cart-item-emoji" aria-hidden="true">{item.emoji}</div>
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>₹{item.price.toLocaleString('en-IN')} each</p>
        <div className="quantity-control">
          <button aria-label={`Decrease ${item.name} quantity`} onClick={() => onChangeQuantity(item.id, -1)}>−</button>
          <span>{item.quantity}</span>
          <button aria-label={`Increase ${item.name} quantity`} onClick={() => onChangeQuantity(item.id, 1)}>+</button>
        </div>
      </div>
      <div className="cart-item-end">
        <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
        <button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </article>
  );
}
