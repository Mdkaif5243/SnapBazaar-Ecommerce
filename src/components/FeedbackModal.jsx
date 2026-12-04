// Module 3 — Store experience feedback: emoji rating + comment.
import { useState } from 'react';
import { X } from 'lucide-react';

const moods = [['😞', 'Poor'], ['😕', 'Okay'], ['🙂', 'Good'], ['😀', 'Great'], ['🤩', 'Loved it']];

export default function FeedbackModal({ onClose, onToast }) {
  const [mood, setMood] = useState(null);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (mood === null) return setError('Pick how your experience was.');
    onToast('Thanks for your feedback!');
    onClose();
  };

  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit} noValidate>
        <button type="button" className="icon-btn close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2>How was your visit?</h2>
        <div className="moods">
          {moods.map(([emoji, label], i) => (
            <button type="button" key={label} className={mood === i ? 'on' : ''} onClick={() => setMood(i)} aria-label={label}>{emoji}</button>
          ))}
        </div>
        <textarea rows="4" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Tell us what we can do better (optional)" />
        {error && <p className="err">{error}</p>}
        <button className="btn btn-dark" type="submit">Send feedback</button>
      </form>
    </div>
  );
}
