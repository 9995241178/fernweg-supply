import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getProductById } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) {
    return <Navigate to="/catalog" replace />;
  }

  function handleAdd() {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="container">
      <div className="detail-grid">
        <div className="detail-media">
          <img src={product.image} alt={product.name} loading="eager" decoding="async" />
        </div>
        <div>
          <span className="eyebrow">{product.category}</span>
          <h1 style={{ fontSize: '2rem', margin: '0.4rem 0' }}>{product.name}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-desc">{product.description}</p>

          <ul className="spec-list">
            {Object.entries(product.specs).map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <span>{value}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="btn btn-primary" onClick={handleAdd}>
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
          <div style={{ marginTop: '1rem' }}>
            <Link to="/catalog" style={{ fontSize: '0.9rem', color: 'var(--color-ink-soft)' }}>
              ← Back to catalog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
