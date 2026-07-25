import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Fernweg Supply · Est. small batch</span>
            <h1>Gear that earns its weight.</h1>
            <p>
              Eight items, tested until they weren't interesting to test anymore.
              No seasonal drops, no colorways — just the version that worked.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <Link to="/catalog" className="btn btn-primary">
                View catalog
              </Link>
              <a href="#philosophy" className="btn btn-outline">
                Our approach
              </a>
            </div>
          </div>
          <div className="hero-figure" aria-hidden="true" />
        </div>
      </section>

      <section id="philosophy" className="container" style={{ padding: '3rem 0' }}>
        <div className="section-heading">
          <h2 style={{ fontSize: '1.5rem' }}>Why so few products?</h2>
        </div>
        <p style={{ maxWidth: '60ch', color: 'var(--color-ink-soft)' }}>
          Every item in the catalog replaces three that came before it. We'd rather
          sell one percolator that lasts than four that don't. Browse the full run
          in the catalog — everything shown is in stock and ships from one warehouse.
        </p>
      </section>
    </>
  );
}
