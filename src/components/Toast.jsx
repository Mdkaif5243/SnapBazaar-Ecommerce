// Module 3 — Non-blocking toast notifications (bottom-right).
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';

export default function Toast({ toasts }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.type === 'error' ? <AlertCircle size={18} /> : t.type === 'info' ? <Info size={18} /> : <CheckCircle2 size={18} color="#C8E83A" />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
