// Module 1 — Checkout form with Indian address validation and order confirmation.
import { useState } from 'react';
import { X } from 'lucide-react';
import { inr, calcTotals } from '../utils.js';

const STATES = ['Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

const rules = {
  name: (v) => (v.trim().length < 3 ? 'Name must be at least 3 characters' : !/^[A-Za-z ]+$/.test(v.trim()) ? 'Use letters only' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address'),
  phone: (v) => (/^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit number starting with 6–9'),
  street: (v) => (v.trim().length < 5 ? 'Street address needs at least 5 characters' : ''),
  city: (v) => (v.trim().length < 5 ? 'City needs at least 5 characters' : ''),
  state: (v) => (v ? '' : 'Select your state'),
  pin: (v) => (/^\d{6}$/.test(v) ? '' : 'PIN code must be exactly 6 digits'),
};

const empty = { name: '', email: '', phone: '', street: '', city: '', state: '', pin: '', payment: 'UPI' };

export default function CheckoutForm({ cart, discountPct, onClose, onPlaced }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const { total } = calcTotals(cart, discountPct);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const blur = (e) => { const { name } = e.target; if (rules[name]) setErrors((er) => ({ ...er, [name]: rules[name](values[name]) })); };

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    Object.keys(rules).forEach((k) => { found[k] = rules[k](values[k]); });
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    onPlaced(values);
  };

  const field = (name, label, props = {}) => (
    <label className="field">
      <span>{label}</span>
      <input name={name} value={values[name]} onChange={change} onBlur={blur} className={errors[name] ? 'invalid' : ''} {...props} />
      {errors[name] && <small className="err">{errors[name]}</small>}
    </label>
  );

  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal wide" onClick={(e) => e.stopPropagation()} onSubmit={submit} noValidate>
        <button type="button" className="icon-btn close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2>Delivery details</h2>
        <div className="form-grid">
          {field('name', 'Full name', { autoComplete: 'name' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('phone', 'Phone number', { inputMode: 'numeric', maxLength: 10 })}
          {field('pin', 'PIN code', { inputMode: 'numeric', maxLength: 6 })}
          <div className="span2">{field('street', 'Street address')}</div>
          {field('city', 'City')}
          <label className="field">
            <span>State</span>
            <select name="state" value={values.state} onChange={change} onBlur={blur} className={errors.state ? 'invalid' : ''}>
              <option value="">Select state</option>
              {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.state && <small className="err">{errors.state}</small>}
          </label>
        </div>
        <fieldset className="payments">
          <legend>Payment method</legend>
          {['UPI', 'Card', 'Cash on Delivery'].map((m) => (
            <label key={m} className={values.payment === m ? 'on' : ''}>
              <input type="radio" name="payment" value={m} checked={values.payment === m} onChange={change} /> {m}
            </label>
          ))}
        </fieldset>
        <button className="btn btn-dark full" type="submit">Place order · {inr(total)}</button>
      </form>
    </div>
  );
}
