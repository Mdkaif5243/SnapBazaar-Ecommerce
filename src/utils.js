import { useState, useEffect } from 'react';

export const FREE_SHIP = 2000;
export const inr = (n) => '₹' + n.toLocaleString('en-IN');

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ } }, [key, value]);
  return [value, setValue];
}

export const placeholder = (title = '') =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#DFE2E6"/><text x="200" y="270" font-family="Arial" font-size="130" font-weight="700" text-anchor="middle" fill="#A1A5AE">${(title[0] || 'S').toUpperCase()}</text></svg>`);

export const imgFallback = (title) => (e) => { e.currentTarget.onerror = null; e.currentTarget.src = placeholder(title); };

export function calcTotals(cart, pct) {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = Math.round((subtotal * pct) / 100);
  const gst = Math.round((subtotal - discount) * 0.18);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : 99;
  return { subtotal, discount, gst, shipping, total: subtotal - discount + gst + shipping };
}
