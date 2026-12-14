import ProductCard from './ProductCard.jsx';

// ProductList receives products and onAddToCart as PROPS from App.jsx.
export default function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
