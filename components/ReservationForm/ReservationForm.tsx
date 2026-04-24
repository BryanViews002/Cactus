'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './ReservationForm.module.css';

interface FormData {
  date: string;
  time: string;
  partySize: string;
  name: string;
  phone: string;
  occasion: string;
  requests: string;
}

const TIME_SLOTS = [
  '7:30 AM', '8:30 AM', '9:30 AM', '10:30 AM', '11:30 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
];

const PARTY_SIZES = ['1–2 guests', '3–4 guests', '5–8 guests', '9–15 guests', '16+ guests'];

const OCCASIONS = [
  'Birthday', 'Anniversary', 'Date Night', 'Business Lunch',
  'Family Outing', 'Brunch', 'Other',
];

const STEPS = ['Date & Time', 'Your Details', 'Confirmed'];

type Errors = Partial<Record<keyof FormData, string>>;

const getTodayStr = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

export default function ReservationForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    date: '',
    time: '',
    partySize: '',
    name: '',
    phone: '',
    occasion: '',
    requests: '',
  });
  const [errors, setErrors] = useState<Errors>({});

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateStep1 = (): boolean => {
    const errs: Errors = {};
    if (!form.date) errs.date = 'Please select a date.';
    else if (form.date < getTodayStr()) errs.date = 'Date cannot be in the past.';
    if (!form.time) errs.time = 'Please choose a time.';
    if (!form.partySize) errs.partySize = 'Please select your party size.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = 'Please enter your full name.';
    if (!form.phone.trim()) errs.phone = 'Please enter your phone number.';
    else if (!/^[\d\s\+\-\(\)]{7,}$/.test(form.phone)) errs.phone = 'Please enter a valid phone number.';
    if (!form.occasion) errs.occasion = 'Please select an occasion.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const nextStep = () => {
    if (step === 0 && !validateStep1()) return;
    if (step === 1 && !validateStep2()) return;
    setStep(s => s + 1);
  };

  const firstName = form.name.split(' ')[0];

  return (
    <div className={styles.formWrapper}>
      {/* Progress */}
      <div className={styles.progress}>
        {STEPS.map((label, i) => (
          <>
            <div key={label} className={`${styles.step} ${i <= step ? (i === step ? styles.active : styles.done) : ''}`}>
              <div className={styles.stepCircle}>
                {i < step ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <polyline points="2,6 5,9 10,3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (i + 1)}
              </div>
              <span className={styles.stepLabel}>{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div key={`conn-${i}`} className={`${styles.stepConnector} ${i < step ? styles.filled : ''}`} />
            )}
          </>
        ))}
      </div>

      {/* Step 1 */}
      {step === 0 && (
        <div className={styles.panel}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="res-date">Date</label>
            <input
              id="res-date"
              type="date"
              className={styles.input}
              value={form.date}
              min={getTodayStr()}
              onChange={set('date')}
            />
            {errors.date && <span className={styles.error}>{errors.date}</span>}
          </div>

          <div className={styles.row2}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="res-time">Time</label>
              <select id="res-time" className={styles.select} value={form.time} onChange={set('time')}>
                <option value="">Select time</option>
                {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.time && <span className={styles.error}>{errors.time}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="res-party">Party Size</label>
              <select id="res-party" className={styles.select} value={form.partySize} onChange={set('partySize')}>
                <option value="">Select size</option>
                {PARTY_SIZES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              {errors.partySize && <span className={styles.error}>{errors.partySize}</span>}
            </div>
          </div>

          <button className={styles.submitBtn} onClick={nextStep}>
            Continue &rarr;
          </button>
        </div>
      )}

      {/* Step 2 */}
      {step === 1 && (
        <div className={styles.panel}>
          <button className={styles.backBtn} onClick={() => setStep(0)}>
            &larr; Back
          </button>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="res-name">Full Name</label>
            <input
              id="res-name"
              type="text"
              className={styles.input}
              placeholder="e.g. Amara Okonkwo"
              value={form.name}
              onChange={set('name')}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="res-phone">Phone Number</label>
            <input
              id="res-phone"
              type="tel"
              className={styles.input}
              placeholder="e.g. 0802 777 7666"
              value={form.phone}
              onChange={set('phone')}
            />
            {errors.phone && <span className={styles.error}>{errors.phone}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="res-occasion">Occasion</label>
            <select id="res-occasion" className={styles.select} value={form.occasion} onChange={set('occasion')}>
              <option value="">Select occasion</option>
              {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.occasion && <span className={styles.error}>{errors.occasion}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="res-requests">Special Requests / Allergies</label>
            <textarea
              id="res-requests"
              className={styles.textarea}
              placeholder="Dietary requirements, seating preferences, decorations..."
              value={form.requests}
              onChange={set('requests')}
            />
          </div>

          <button className={styles.submitBtn} onClick={nextStep}>
            Confirm Reservation &rarr;
          </button>
        </div>
      )}

      {/* Step 3 — Confirmation */}
      {step === 2 && (
        <div className={`${styles.panel} ${styles.confirmWrap}`}>
          {/* Animated checkmark */}
          <svg className={styles.checkmarkSvg} width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle
              className={styles.checkCircle}
              cx="40" cy="40" r="34"
              strokeWidth="1.5"
              fill="none"
            />
            <polyline
              className={styles.checkTick}
              points="26,40 36,50 54,30"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>

          <h2 className={styles.confirmHeading}>You&rsquo;re Confirmed!</h2>
          <p className={styles.confirmMsg}>
            Thank you, <strong style={{ color: 'var(--cream)' }}>{firstName}</strong>. We&rsquo;ll
            call you at <strong style={{ color: 'var(--cream)' }}>{form.phone}</strong> within
            30 minutes to confirm your booking. We look forward to hosting you at Cactus.
          </p>

          <div className={styles.summaryCard}>
            {[
              { k: 'Date', v: form.date },
              { k: 'Time', v: form.time },
              { k: 'Party Size', v: form.partySize },
              { k: 'Occasion', v: form.occasion },
            ].map(({ k, v }) => (
              <div key={k} className={styles.summaryRow}>
                <span className={styles.summaryKey}>{k}</span>
                <span className={styles.summaryVal}>{v}</span>
              </div>
            ))}
          </div>

          <Link href="/menu" className="btn-primary" style={{ display: 'inline-flex' }}>
            Explore Our Menu &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
