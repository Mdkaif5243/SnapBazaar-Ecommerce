// Module 4 — Footer with quick links and newsletter form.
import { useState } from 'react';
import { Logo } from './Navbar.jsx';

export default function Footer({ onToast }) {
  const [email, setEmail] = useState('');
  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return onToast('Enter a valid email address', 'error');
    onToast('You are on the list. Welcome to SnapBazaar!');
    setEmail('');
  };
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo dark /><p className="muted-dark">Multi-category D2C store for electronics, footwear, fashion and accessories.</p></div>
        <div>
          <h4>Quick links</h4>
          <a href="#shop">Shop all</a><a href="#top">Back to top</a><a href="#shop">Track order</a><a href="#shop">Returns policy</a>
        </div>
        <form onSubmit={subscribe} noValidate>
          <h4>Get drop alerts</h4>
          <div className="newsletter">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email for newsletter" />
            <button className="btn btn-lime small" type="submit">Subscribe</button>
          </div>
        </form>
      </div>
      <p className="copyright">© 2026 SnapBazaar. All rights reserved.</p>
    </footer>
  );
}
