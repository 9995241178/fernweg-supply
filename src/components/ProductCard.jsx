import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width={600}
          height={600}
        />
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <span className="product-name">{product.name}</span>
        <span className="price-tag">
          <span className="hole" aria-hidden="true" />${product.price}
        </span>
      </div>
    </Link>
  );
}
