// Module 2 — Responsive product grid with skeleton loading and empty state.
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, loading, wishlist, cart, onAdd, onCartQty, onWish, onQuickView, onReset, searching }) {
  if (loading) {
    return (
      <div className="grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card skeleton-card">
            <div className="skeleton img" />
            <div className="skeleton-body">
              <div className="skeleton line" />
              <div className="skeleton line short" />
              <div className="skeleton price" />
              <div className="skeleton-actions">
                <div className="skeleton pill" />
                <div className="skeleton pill" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (products.length === 0) {
    return (
      <div className="empty">
        <h3>{searching ? 'No products match your search' : 'No products match your filters'}</h3>
        <p className="muted">{searching ? 'Try another product name, brand, category or description.' : 'Try a different search or clear your filters.'}</p>
        <button className="btn btn-dark" onClick={onReset}>Reset Filters</button>
      </div>
    );
  }
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          cart={cart}
          wished={wishlist.includes(p.id)}
          onAdd={onAdd}
          onCartQty={onCartQty}
          onWish={onWish}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
}
