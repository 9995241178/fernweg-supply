import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty-state">
        <span className="eyebrow">404</span>
        <h2 style={{ margin: '0.5rem 0' }}>That trail doesn't exist.</h2>
        <p>The page you're looking for was never mapped.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to home
        </Link>
      </div>
    </div>
  );
}
