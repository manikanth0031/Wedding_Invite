import { useState } from 'react';
import Ornament from './Ornament.jsx';
import { googleSheetsEndpoint } from '../config.js';

export default function RSVP() {
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = form.get('guestName').toString().trim();
    if (!name) {
      setStatus('Please enter your name before sending your RSVP.');
      return;
    }
    if (!googleSheetsEndpoint) {
      setStatus('Google Sheets is not connected yet. Your RSVP was not sent. Please try again after the invitation owner configures the sheet.');
      return;
    }

    const response = {
      guestName: name,
      attendees: Number(form.get('attendees')),
      attendance: form.get('attendance'),
      wishes: form.get('wishes').toString().trim(),
    };

    setSubmitting(true);
    setStatus('');
    try {
      await fetch(googleSheetsEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(response),
      });
      formElement.reset();
      setStatus(`Thank you, ${name}. Your RSVP request was sent to Google Sheets. This page cannot verify whether it was added to the sheet.`);
    } catch {
      setStatus('We could not send your RSVP. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section rsvp-section" id="rsvp">
      <div className="section-inner rsvp-layout">
        <div className="rsvp-heading">
          <p className="eyebrow">We hope you can join us</p>
          <h2 className="section-title">Kindly reply</h2>
          <Ornament>❦</Ornament>
          <p>Your presence would mean the world to us. Please let us know if you can celebrate with us.</p>
        </div>
        <form className="rsvp-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input name="guestName" type="text" autoComplete="name" required maxLength="100" placeholder="How should we address you?" />
          </label>
          <label>
            Number of attendees
            <input name="attendees" type="number" min="1" step="1" required defaultValue="1" />
          </label>
          <fieldset>
            <legend>Will you be joining us?</legend>
            <label className="radio-option"><input name="attendance" type="radio" value="yes" required /> Joyfully accepts</label>
            <label className="radio-option"><input name="attendance" type="radio" value="no" /> Regretfully declines</label>
          </fieldset>
          <label>
            A message for the couple <span className="optional">(optional)</span>
            <textarea name="wishes" rows="3" maxLength="500" placeholder="Share your warm wishes..." />
          </label>
          <button className="button button-filled" type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send your reply'}
          </button>
          {status && <p className="form-confirmation" role="status">{status}</p>}
          <p className="privacy-note">
            {googleSheetsEndpoint
              ? 'Your RSVP is sent to the couple’s Apps Script endpoint for Google Sheets storage.'
              : 'Google Sheets is not connected yet; no RSVP will be sent until the owner configures it.'}
          </p>
        </form>
      </div>
    </section>
  );
}
