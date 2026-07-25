import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  function selectCategory(category) {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  return (
    <div className="container">
      <div className="section-heading">
        <h2 style={{ fontSize: '1.5rem' }}>Full catalog</h2>
        <span className="eyebrow">{filtered.length} items</span>
      </div>

      <div className="filter-row">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`chip ${activeCategory === category ? 'active' : ''}`}
            onClick={() => selectCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
