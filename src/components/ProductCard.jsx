// Module 2 — Single product card: image, badge, rating, price, wishlist, quick view, add to cart.
import { Heart, Star, Eye, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { inr, placeholder, imgFallback } from '../utils.js';

export default function ProductCard({ product, cart, wished, onAdd, onCartQty, onWish, onQuickView }) {
  const { title, category, price, rating, thumbnail } = product;
  const cartItem = cart.find((item) => item.id === product.id);
  return (
    <article className="card product product-card">
      <div className="img-wrap">
        <img src={thumbnail || placeholder(title)} alt={title} loading="lazy" onError={imgFallback(title)} />
        <span className={`product-micro-badge ${rating >= 4.5 ? 'hot' : 'new'}`}>
          {rating >= 4.5 ? 'HOT' : 'NEW'}
        </span>
        <span className="cat-badge card-category">{category.replace(/-/g, ' ')}</span>
        <button className={`wish ${wished ? 'on' : ''}`} onClick={() => onWish(product)} aria-label="Toggle wishlist"><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button>
        <button className="quick-view-overlay" onClick={() => onQuickView(product)}>
          <Eye size={14} /> Quick View
        </button>
      </div>
      <div className="card-body">
        <h3 className="p-title">{title}</h3>
        <div className="rating"><Star size={14} fill="#141517" /> {rating.toFixed(1)}</div>
        <div className="price">{inr(price)}</div>
        <div className="card-actions">
          {cartItem ? (
            <div className="cart-stepper" aria-label={`${cartItem.qty} in cart`}>
              <button onClick={() => onCartQty(product.id, -1)} aria-label={`Decrease ${title} quantity`}><Minus size={14} /></button>
              <span>{cartItem.qty}</span>
              <button onClick={() => onCartQty(product.id, 1)} aria-label={`Increase ${title} quantity`} disabled={cartItem.qty >= (product.stock || 99)}><Plus size={14} /></button>
            </div>
          ) : (
            <button className="btn btn-dark small" onClick={() => onAdd(product)}>Add to Cart <span className="arrow"><ArrowUpRight size={12} /></span></button>
          )}
        </div>
      </div>
    </article>
  );
}
