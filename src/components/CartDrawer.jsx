// Module 3 — Slide-over cart: quantity controls, free-delivery bar, promo code and totals.
import { useState } from 'react';
import { X, Plus, Minus, Trash2, ArrowUpRight } from 'lucide-react';
import { inr, placeholder, imgFallback, calcTotals, FREE_SHIP } from '../utils.js';
import ConfirmModal from './ConfirmModal.jsx';

export default function CartDrawer({ open, cart, discountPct, onDiscount, onClose, onQty, onRemove, onClearCart, onToast, onCheckout }) {
  const [code, setCode] = useState('');
  const [promoMsg, setPromoMsg] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const { subtotal, discount, gst, shipping, total } = calcTotals(cart, discountPct);
  const remaining = Math.max(0, FREE_SHIP - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100);

  const applyPromo = () => {
    if (code.trim().toUpperCase() === 'SNAP10') {
      onDiscount(10);
      setPromoMsg({ ok: true, text: 'SNAP10 applied: 10% off' });
      if (discountPct !== 10) onToast('Coupon SNAP10 applied');
    } else {
      onDiscount(0); setPromoMsg({ ok: false, text: 'Invalid promo code' });
    }
  };

  const updatePromoCode = (value) => {
    const wasApplied = code.trim().toUpperCase() === 'SNAP10';
    setCode(value);
    if (value.trim().toUpperCase() === 'SNAP10') {
      onDiscount(10);
      setPromoMsg({ ok: true, text: 'SNAP10 applied: 10% off' });
      if (!wasApplied && discountPct !== 10) onToast('Coupon SNAP10 applied');
    } else {
      onDiscount(0);
      setPromoMsg(null);
    }
  };

  const confirmPendingAction = () => {
    if (pendingAction?.type === 'remove') onRemove(pendingAction.item.id);
    if (pendingAction?.type === 'clear') {
      onClearCart();
      setCode('');
      setPromoMsg(null);
    }
    setPendingAction(null);
  };

  return (
    <div className={`drawer-wrap ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer">
        <div className="drawer-head">
          <h3>Your cart</h3>
          <div className="drawer-head-actions">
            {cart.length > 0 && <button className="clear-cart" onClick={() => setPendingAction({ type: 'clear' })}>Clear cart</button>}
            <button className="icon-btn" onClick={onClose} aria-label="Close cart"><X size={20} /></button>
          </div>
        </div>
        {cart.length === 0 ? <p className="muted pad">Your cart is empty. Add something you like.</p> : (
          <>
            <div className="ship">
              <p>{remaining > 0 ? `Add ${inr(remaining)} more for free delivery` : 'You unlocked free delivery'}</p>
              <div className="bar"><div style={{ width: `${progress}%` }} /></div>
            </div>
            <div className="drawer-items">
              {cart.map((i) => (
                <div className="cart-item" key={i.id}>
                  <img src={i.thumbnail || placeholder(i.title)} alt={i.title} onError={imgFallback(i.title)} />
                  <div>
                    <h4>{i.title}</h4>
                    <div className="price small">{inr(i.price)}</div>
                    <div className="qty">
                      <button onClick={() => onQty(i.id, -1)} aria-label="Decrease"><Minus size={12} /></button>
                      <span>{i.qty}</span>
                      <button onClick={() => onQty(i.id, 1)} aria-label="Increase"><Plus size={12} /></button>
                    </div>
                  </div>
                  <button className="icon-btn" onClick={() => setPendingAction({ type: 'remove', item: i })} aria-label={`Remove ${i.title} from cart`}><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
            <div className="drawer-foot">
              <div className="promo">
                <input value={code} onChange={(e) => updatePromoCode(e.target.value)} placeholder="Enter SNAP10" aria-label="Promo code" />
                <button className="btn btn-ghost small" onClick={applyPromo}>Apply</button>
              </div>
              {promoMsg && <p className={promoMsg.ok ? 'ok-text' : 'err'}>{promoMsg.text}</p>}
              <dl className="totals">
                <div><dt>Subtotal</dt><dd>{inr(subtotal)}</dd></div>
                {discount > 0 && <div><dt>Discount</dt><dd>− {inr(discount)}</dd></div>}
                <div><dt>GST (18%)</dt><dd>{inr(gst)}</dd></div>
                <div><dt>Delivery</dt><dd>{shipping === 0 ? 'Free' : inr(shipping)}</dd></div>
                <div className="grand"><dt>Total</dt><dd>{inr(total)}</dd></div>
              </dl>
              <button className="btn btn-dark full" onClick={onCheckout}>Checkout <span className="arrow"><ArrowUpRight size={14} /></span></button>
            </div>
          </>
        )}
      </aside>
      {pendingAction && (
        <ConfirmModal
          title={pendingAction.type === 'clear' ? 'Clear your cart?' : 'Remove this item?'}
          message={pendingAction.type === 'clear'
            ? 'This will remove every item from your cart.'
            : `Are you sure you want to remove ${pendingAction.item.title} from your cart?`}
          confirmLabel={pendingAction.type === 'clear' ? 'Clear cart' : 'Remove item'}
          onCancel={() => setPendingAction(null)}
          onConfirm={confirmPendingAction}
        />
      )}
    </div>
  );
}
