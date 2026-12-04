import { AlertTriangle } from 'lucide-react';

export default function ConfirmModal({ title, message, confirmLabel, onCancel, onConfirm }) {
  return (
    <div className="overlay confirm-overlay" onClick={onCancel}>
      <section
        className="confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="confirm-icon"><AlertTriangle size={22} /></div>
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>
        <div className="confirm-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-lime" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </section>
    </div>
  );
}
