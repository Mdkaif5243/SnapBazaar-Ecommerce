// Module 2 — Quick-view modal with quantity selector and customer reviews (saved in localStorage).
import { useState } from 'react';
import { X, Star, Minus, Plus, ArrowUpRight } from 'lucide-react';
import { inr, placeholder, imgFallback, useLocalStorage } from '../utils.js';

export function Stars({ value, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button type="button" key={n} onClick={() => onChange && onChange(n)} disabled={!onChange} aria-label={`${n} star`}>
          <Star size={20} fill={n <= value ? '#141517' : 'none'} />
        </button>
      ))}
    </div>
  );
}

export default function ProductModal({ product, cart, viewCount, onClose, onAdd, onCartQty, onToast }) {
  const [qty, setQty] = useState(1);
  const [allReviews, setAllReviews] = useLocalStorage('sb_reviews', {});
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const reviews = allReviews[product.id] || [];
  const inStock = product.stock > 0;
  const cartItem = cart.find((item) => item.id === product.id);

  const submitReview = (e) => {
    e.preventDefault();
    if (rating === 0) return setError('Pick a star rating.');
    if (comment.trim().length < 5) return setError('Write at least 5 characters.');
    const review = { rating, comment: comment.trim(), date: new Date().toLocaleDateString('en-IN') };
    setAllReviews({ ...allReviews, [product.id]: [review, ...reviews] });
    setRating(0); setComment(''); setError('');
    onToast('Thanks for your review!');
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal wide" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="icon-btn close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className="qv-grid">
          <div className="img-wrap qv-img"><img src={product.thumbnail || placeholder(product.title)} alt={product.title} onError={imgFallback(product.title)} /></div>
          <div>
            <span className="cat-badge static">{product.category.replace(/-/g, ' ')}</span>
            <h2>{product.title}</h2>
            <div className="rating">
              <Star size={14} fill="#141517" /> {product.rating.toFixed(1)}
              <span className="view-count">Viewed {viewCount} times</span>
            </div>
            <div className="price big">{inr(product.price)}</div>
            <p className="muted">{product.description}</p>
            <p className={inStock ? 'stock ok' : 'stock out'}>{inStock ? `In stock (${product.stock} left)` : 'Out of stock'}</p>
            <div className="qty-row">
              {cartItem ? (
                <div className="cart-stepper" aria-label={`${cartItem.qty} in cart`}>
                  <button onClick={() => onCartQty(product.id, -1)} aria-label={`Decrease ${product.title} quantity`}><Minus size={14} /></button>
                  <span>{cartItem.qty}</span>
                  <button onClick={() => onCartQty(product.id, 1)} aria-label={`Increase ${product.title} quantity`} disabled={cartItem.qty >= (product.stock || 99)}><Plus size={14} /></button>
                </div>
              ) : (
                <>
                  <div className="qty">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease"><Minus size={14} /></button>
                    <span>{qty}</span>
                    <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} aria-label="Increase"><Plus size={14} /></button>
                  </div>
                  <button className="btn btn-dark" disabled={!inStock} onClick={() => { onAdd(product, qty); setQty(1); }}>
                    Add to Cart <span className="arrow"><ArrowUpRight size={14} /></span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        <section className="reviews">
          <h3>Reviews &amp; Feedback</h3>
          <form onSubmit={submitReview} noValidate>
            <Stars value={rating} onChange={setRating} />
            <textarea rows="3" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share how this product worked for you" />
            {error && <p className="err">{error}</p>}
            <button className="btn btn-dark small" type="submit">Submit review</button>
          </form>
          {reviews.length === 0 ? <p className="muted">No reviews yet. Be the first.</p> : reviews.map((r, i) => (
            <div className="review" key={i}><Stars value={r.rating} /><p>{r.comment}</p><span className="muted">{r.date}</span></div>
          ))}
        </section>
      </div>
    </div>
  );
}
