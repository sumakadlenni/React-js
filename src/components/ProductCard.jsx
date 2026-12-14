// ProductCard receives one product and the add function through PROPS.
export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-emoji" aria-hidden="true">{product.emoji}</div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong className="price">₹{product.price.toLocaleString('en-IN')}</strong>
      </div>
      <button className="primary-button" onClick={() => onAddToCart(product)}>
        <span>+</span> Add to Cart
      </button>
    </article>
  );
}
