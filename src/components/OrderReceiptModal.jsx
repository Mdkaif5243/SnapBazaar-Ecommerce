import { CheckCircle2 } from 'lucide-react';
import { inr } from '../utils.js';

export default function OrderReceiptModal({ order, onClose }) {
  return (
    <div className="overlay receipt-overlay" onClick={onClose}>
      <section className="receipt-modal" role="dialog" aria-modal="true" aria-labelledby="receipt-title" onClick={(event) => event.stopPropagation()}>
        <div className="receipt-heading">
          <div>
            <p className="receipt-eyebrow">SNAPBAZAAR ORDER RECEIPT</p>
            <h2 id="receipt-title">Thank you for your order!</h2>
          </div>
          <span className="order-status"><CheckCircle2 size={16} /> Order Confirmed</span>
        </div>
        <div className="receipt-meta">
          <div><span>Order ID</span><strong>{order.id}</strong></div>
          <div><span>Order Date</span><strong>{order.date}</strong></div>
        </div>
        <section className="receipt-section">
          <h3>Delivery details</h3>
          <p><strong>{order.customer.name}</strong> · {order.customer.phone}</p>
          <p>{order.customer.address}</p>
          <p>Payment method: <strong>{order.paymentMethod}</strong></p>
        </section>
        <section className="receipt-section">
          <h3>Items</h3>
          <div className="receipt-items">
            {order.items.map((item) => (
              <div className="receipt-item" key={item.id}>
                <div><strong>{item.title}</strong><span>{item.qty} × {inr(item.price)}</span></div>
                <strong>{inr(item.price * item.qty)}</strong>
              </div>
            ))}
          </div>
        </section>
        <dl className="receipt-totals">
          <div><dt>Subtotal</dt><dd>{inr(order.totals.subtotal)}</dd></div>
          {order.totals.discount > 0 && <div><dt>Discount</dt><dd>− {inr(order.totals.discount)}</dd></div>}
          <div><dt>GST (18%)</dt><dd>{inr(order.totals.gst)}</dd></div>
          <div><dt>Delivery</dt><dd>{order.totals.shipping === 0 ? 'Free' : inr(order.totals.shipping)}</dd></div>
          <div className="receipt-grand"><dt>Final Total</dt><dd>{inr(order.totals.total)}</dd></div>
        </dl>
        <button className="btn btn-lime full" onClick={onClose}>Continue Shopping</button>
      </section>
    </div>
  );
}
