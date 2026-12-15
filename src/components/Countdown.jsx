import { useEffect, useState } from 'react';
import Ornament from './Ornament.jsx';

function getRemaining() {
  const now = new Date();
  const target = new Date(2027, 1, 21);
  const milliseconds = Math.max(0, target.getTime() - now.getTime());
  return {
    Days: Math.floor(milliseconds / 86_400_000),
    Hours: Math.floor((milliseconds / 3_600_000) % 24),
    Minutes: Math.floor((milliseconds / 60_000) % 60),
    Seconds: Math.floor((milliseconds / 1_000) % 60),
  };
}

export default function Countdown() {
  const [remaining, setRemaining] = useState(getRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section" aria-label="Countdown to the Muhurtham">
      <div className="countdown-inner">
        <p className="eyebrow countdown-message">Counting down to their big day!❤️</p>
        <h2 className="section-title">The Muhurtham</h2>
        <p className="countdown-date">21 February 2027</p>
        <Ornament>❈</Ornament>
        <div className="countdown-grid" role="timer" aria-live="off">
          {Object.entries(remaining).map(([label, value]) => (
            <div className="countdown-unit" key={label}>
              <strong>{String(value).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
