// Module 2 — Single product card: image, badge, rating, price, wishlist, quick view, add to cart.
import { Heart, Star, Eye, ArrowUpRight } from 'lucide-react';
import { inr, placeholder, imgFallback } from '../utils.js';

export default function ProductCard({ product, wished, onAdd, onWish, onQuickView }) {
  const { title, category, price, rating, thumbnail } = product;
  return (
    <article className="card product">
      <div className="img-wrap">
        <img src={thumbnail || placeholder(title)} alt={title} loading="lazy" onError={imgFallback(title)} />
        <span className="cat-badge">{category.replace(/-/g, ' ')}</span>
        <button className={`wish ${wished ? 'on' : ''}`} onClick={() => onWish(product)} aria-label="Toggle wishlist"><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button>
      </div>
      <div className="card-body">
        <h3 className="p-title">{title}</h3>
        <div className="rating"><Star size={14} fill="#141517" /> {rating.toFixed(1)}</div>
        <div className="price">{inr(price)}</div>
        <div className="card-actions">
          <button className="btn btn-ghost small" onClick={() => onQuickView(product)}><Eye size={14} /> Quick View</button>
          <button className="btn btn-dark small" onClick={() => onAdd(product)}>Add to Cart <span className="arrow"><ArrowUpRight size={12} /></span></button>
        </div>
      </div>
    </article>
  );
}
