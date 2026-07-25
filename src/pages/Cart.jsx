import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, subtotal, setQty, removeItem, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <Link to="/catalog" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Browse the catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <div className="section-heading">
        <h2 style={{ fontSize: '1.5rem' }}>Your cart</h2>
        <button
          type="button"
          onClick={clear}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-ink-soft)',
            cursor: 'pointer',
            fontSize: '0.85rem',
          }}
        >
          Clear all
        </button>
      </div>

      {items.map((item) => (
        <div className="cart-row" key={item.id}>
          <img src={item.image} alt={item.name} loading="lazy" />
          <div>
            <div style={{ fontWeight: 500 }}>{item.name}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-ink-soft)' }}>
              ${item.price} each
            </div>
          </div>
          <div className="qty-control">
            <button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease quantity">
              −
            </button>
            <span>{item.qty}</span>
            <button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase quantity">
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-clay-dark)',
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <div className="cart-summary">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <button type="button" className="btn btn-primary" style={{ marginTop: '1.5rem' }} disabled>
        Checkout (demo only)
      </button>
    </div>
  );
}
