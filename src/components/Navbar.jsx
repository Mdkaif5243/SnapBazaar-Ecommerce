// Module 4 — Layout: sticky navbar with search, wishlist and cart badges, plus hero banner and trust bar.
import { Search, X, Heart, ShoppingBag, Package, Truck, RotateCcw, BadgeCheck, Headphones, ArrowUpRight } from 'lucide-react';

export function Logo({ dark }) {
  return <span className="logo"><span style={{ color: dark ? '#FFFFFF' : '#141517' }}>Snap</span><span className="logo-lime">Bazaar</span></span>;
}

export function Navbar({ query, onQuery, wishlistCount, cartCount, orderCount, wishlistActive, onWishlist, onOrders, onCart }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#top" className="logo-link" aria-label="SnapBazaar home"><Logo /></a>
        <div className="search">
          <Search size={18} />
          <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search sneakers, phones, bags…" aria-label="Search products" />
          {query && <button className="icon-btn" onClick={() => onQuery('')} aria-label="Clear search"><X size={16} /></button>}
        </div>
        <div className="nav-actions">
          <button className="icon-btn big" onClick={onWishlist} aria-label="Toggle wishlist view" aria-pressed={wishlistActive}>
            <Heart size={22} />{wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </button>
          <button className="icon-btn big" onClick={onOrders} aria-label="Orders" title="Orders">
            <Package size={22} />{orderCount > 0 && <span className="badge">{orderCount}</span>}
          </button>
          <button className="icon-btn big" onClick={onCart} aria-label="Open cart"><ShoppingBag size={22} />{cartCount > 0 && <span className="badge">{cartCount}</span>}</button>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>Gear that moves<br />as fast as you.</h1>
          <p>Electronics, footwear, fashion and accessories — free delivery on orders above ₹2,000.</p>
          <a href="#shop" className="btn btn-lime">Shop the drop <span className="arrow dark"><ArrowUpRight size={14} /></span></a>
        </div>
        <aside className="hero-promo" aria-label="Special offer">
          <p className="hero-promo-deal">FLAT 10% OFF</p>
          <p className="hero-promo-code">Use Code: <strong>SNAP10</strong></p>
          <p className="hero-promo-delivery">Free Express Delivery above ₹2,000</p>
        </aside>
      </div>
    </section>
  );
}

const perks = [
  { icon: Truck, text: 'Fast Delivery' },
  { icon: RotateCcw, text: 'Easy Returns' },
  { icon: BadgeCheck, text: 'Verified Quality' },
  { icon: Headphones, text: '24/7 Support' },
];

export function TrustBar() {
  return (
    <section className="trust container">
      <div className="trust-grid">
        {perks.map(({ icon: Icon, text }) => (<div key={text} className="trust-item"><Icon size={22} color="#C8E83A" /><span>{text}</span></div>))}
      </div>
    </section>
  );
}
