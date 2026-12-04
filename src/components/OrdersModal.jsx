import { X } from 'lucide-react';
import { inr } from '../utils.js';

export default function OrdersModal({ orders, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <section className="modal wide orders-modal" role="dialog" aria-modal="true" aria-labelledby="orders-title" onClick={(event) => event.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose} aria-label="Close orders"><X size={20} /></button>
        <h2 id="orders-title">My Orders</h2>
        {orders.length === 0 ? (
          <div className="orders-empty">
            <p className="muted">You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div className="order-history-list">
            {orders.map((order) => (
              <article className="order-history-card" key={order.id}>
                <div className="order-history-heading">
                  <div><strong>{order.id}</strong><span>{order.date}</span></div>
                  <span className="order-status">{order.status}</span>
                </div>
                <div className="order-history-customer">
                  <strong>{order.customer.name}</strong> · {order.customer.phone}
                  <p>{order.customer.address}</p>
                  <p>Payment method: {order.paymentMethod}</p>
                </div>
                <div className="receipt-items">
                  {order.items.map((item) => (
                    <div className="receipt-item" key={item.id}>
                      <div><strong>{item.title}</strong><span>{item.qty} × {inr(item.price)}</span></div>
                      <strong>{inr(item.price * item.qty)}</strong>
                    </div>
                  ))}
                </div>
                <div className="order-history-total"><span>Total</span><strong>{inr(order.totals.total)}</strong></div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
