import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courses, validCoupons } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './Payment.css';

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enrollCourse, addNotification } = useAuth();
  const course = courses.find(c => c.id === parseInt(id));

  const [payMethod, setPayMethod] = useState('card');
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [step, setStep] = useState(1); // 1=payment, 2=success
  const [processing, setProcessing] = useState(false);
  const [cardForm, setCardForm] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [cardErrors, setCardErrors] = useState({});

  if (!course) return <div>Course not found</div>;

  const basePrice = course.price;
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percent') discount = Math.round(basePrice * appliedCoupon.discount / 100);
    else discount = Math.min(appliedCoupon.discount, basePrice);
  }
  const finalPrice = Math.max(0, basePrice - discount);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) { setCouponError('Please enter a coupon code.'); return; }
    if (validCoupons[code]) {
      setAppliedCoupon(validCoupons[code]);
      setCouponError('');
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid coupon code. Try LEARN50, FLAT200, or NEWUSER.');
    }
  };

  const validateCard = () => {
    const errs = {};
    if (!/^\d{16}$/.test(cardForm.number.replace(/\s/g, ''))) errs.number = 'Enter a valid 16-digit card number.';
    if (!cardForm.name.trim()) errs.name = 'Cardholder name is required.';
    if (!/^\d{2}\/\d{2}$/.test(cardForm.expiry)) errs.expiry = 'Enter expiry as MM/YY.';
    if (!/^\d{3,4}$/.test(cardForm.cvv)) errs.cvv = 'Enter a valid CVV.';
    setCardErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = () => {
    if (payMethod === 'card' && !validateCard()) return;
    setProcessing(true);
    setTimeout(() => {
      enrollCourse(course.id);
      addNotification({
        type: 'payment',
        title: 'Payment Successful!',
        message: `You are now enrolled in ${course.title}. Transaction ID: TXN${Date.now().toString().slice(-8)}`,
        icon: '✅',
      });
      setProcessing(false);
      setStep(2);
    }, 2000);
  };

  const formatCardNumber = (val) => {
    return val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  };

  if (step === 2) return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Payment Successful" />
        <div className="payment-success">
          <div className="success-animation">🎉</div>
          <h2>Payment Successful!</h2>
          <p>You are now enrolled in <strong>{course.title}</strong></p>
          <div className="txn-details">
            <div><span>Transaction ID</span><strong>TXN{Date.now().toString().slice(-8)}</strong></div>
            <div><span>Amount Paid</span><strong>₹{finalPrice.toLocaleString()}</strong></div>
            <div><span>Course</span><strong>{course.title}</strong></div>
            <div><span>Status</span><strong style={{ color: '#00B894' }}>✅ Confirmed</strong></div>
          </div>
          <div className="success-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
            <button className="btn btn-outline" onClick={() => navigate('/my-learning')}>View My Learning</button>
          </div>
        </div>
      </main>
    </div>
  );

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Complete Payment" />
        <div className="payment-layout">

          {/* Payment Form */}
          <div className="payment-form-col">
            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>Payment Method</h3>
              <div className="payment-methods">
                {[
                  { id: 'card', icon: '💳', label: 'Credit / Debit Card' },
                  { id: 'upi', icon: '📱', label: 'UPI' },
                  { id: 'netbanking', icon: '🏦', label: 'Net Banking' },
                  { id: 'wallet', icon: '👛', label: 'Wallet' },
                ].map(m => (
                  <label key={m.id} className={`payment-method-option ${payMethod === m.id ? 'selected' : ''}`}>
                    <input type="radio" name="payMethod" checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} />
                    <span className="pay-icon">{m.icon}</span>
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>

              {payMethod === 'card' && (
                <div className="card-form">
                  <div className="form-group">
                    <label>Card Number</label>
                    <div className="input-wrapper">
                      <input
                        className={`form-control ${cardErrors.number ? 'error' : ''}`}
                        placeholder="1234 5678 9012 3456"
                        value={cardForm.number}
                        onChange={e => setCardForm(p => ({ ...p, number: formatCardNumber(e.target.value) }))}
                        maxLength={19}
                      />
                      <span className="input-icon">💳</span>
                    </div>
                    {cardErrors.number && <span className="error-msg">⚠ {cardErrors.number}</span>}
                  </div>
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                      className={`form-control ${cardErrors.name ? 'error' : ''}`}
                      placeholder="As on card"
                      value={cardForm.name}
                      onChange={e => setCardForm(p => ({ ...p, name: e.target.value }))}
                    />
                    {cardErrors.name && <span className="error-msg">⚠ {cardErrors.name}</span>}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        className={`form-control ${cardErrors.expiry ? 'error' : ''}`}
                        placeholder="MM/YY"
                        value={cardForm.expiry}
                        maxLength={5}
                        onChange={e => {
                          let v = e.target.value.replace(/\D/g, '');
                          if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2, 4);
                          setCardForm(p => ({ ...p, expiry: v }));
                        }}
                      />
                      {cardErrors.expiry && <span className="error-msg">⚠ {cardErrors.expiry}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <div className="input-wrapper">
                        <input
                          className={`form-control ${cardErrors.cvv ? 'error' : ''}`}
                          placeholder="•••"
                          type="password"
                          maxLength={4}
                          value={cardForm.cvv}
                          onChange={e => setCardForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g, '') }))}
                        />
                        <span className="input-icon">🔒</span>
                      </div>
                      {cardErrors.cvv && <span className="error-msg">⚠ {cardErrors.cvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              {payMethod === 'upi' && (
                <div className="upi-form">
                  <div className="form-group" style={{ marginTop: '16px' }}>
                    <label>UPI ID</label>
                    <input className="form-control" placeholder="yourname@upi" />
                  </div>
                  <div className="upi-apps">
                    {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                      <button key={app} className="upi-app-btn">{app}</button>
                    ))}
                  </div>
                </div>
              )}

              {payMethod === 'netbanking' && (
                <div style={{ marginTop: '16px' }}>
                  <div className="form-group">
                    <label>Select Bank</label>
                    <select className="form-control">
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                </div>
              )}

              {payMethod === 'wallet' && (
                <div style={{ marginTop: '16px' }}>
                  <div className="wallet-options">
                    {['Paytm', 'PhonePe', 'Amazon Pay', 'Mobikwik'].map(w => (
                      <label key={w} className="wallet-option">
                        <input type="radio" name="wallet" />
                        <span>{w}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Coupon */}
            <div className="card" style={{ marginTop: '16px' }}>
              <h3 style={{ marginBottom: '14px' }}>🎟 Coupon Code</h3>
              <div className="coupon-row">
                <input
                  className="form-control"
                  placeholder="Enter coupon code (try LEARN50)"
                  value={coupon}
                  onChange={e => { setCoupon(e.target.value); setCouponError(''); }}
                  onKeyDown={e => e.key === 'Enter' && applyCoupon()}
                />
                <button className="btn btn-primary" onClick={applyCoupon}>Apply</button>
              </div>
              {couponError && <span className="error-msg" style={{ marginTop: '8px', display: 'block' }}>⚠ {couponError}</span>}
              {appliedCoupon && (
                <div className="coupon-success">
                  ✅ Coupon applied! {appliedCoupon.description}
                  <button onClick={() => { setAppliedCoupon(null); setCoupon(''); }} style={{ background: 'none', border: 'none', color: '#D63031', cursor: 'pointer', marginLeft: '8px' }}>✕</button>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary-col">
            <div className="card">
              <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
              <div className="order-course">
                <img src={course.image} alt={course.title} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{course.title}</div>
                  <div style={{ fontSize: '12px', color: '#636E72' }}>by {course.instructor}</div>
                  <div style={{ fontSize: '12px', color: '#636E72', marginTop: '4px' }}>⏱ {course.duration} · {course.lessons} lessons</div>
                </div>
              </div>
              <div className="order-breakdown">
                <div className="order-row"><span>Original Price</span><span>₹{basePrice.toLocaleString()}</span></div>
                {appliedCoupon && <div className="order-row discount"><span>Discount ({appliedCoupon.description})</span><span>-₹{discount.toLocaleString()}</span></div>}
                <div className="order-row total"><span>Total</span><span>₹{finalPrice.toLocaleString()}</span></div>
              </div>
              <button
                className="btn btn-success btn-lg w-full"
                style={{ marginTop: '20px' }}
                onClick={handlePay}
                disabled={processing}
              >
                {processing ? '⏳ Processing...' : `💳 Pay ₹${finalPrice.toLocaleString()}`}
              </button>
              <div className="secure-badge">
                🔒 Secured by 256-bit SSL encryption
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
