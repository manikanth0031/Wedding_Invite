import { useEffect, useRef } from 'react';
import Ornament from './Ornament.jsx';

export default function ScrollUnfurl({ onComplete }) {
  const completed = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(finishOpening, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  function finishOpening() {
    if (completed.current) return;
    completed.current = true;
    onComplete();
  }

  return (
    <main className="scroll-opening" aria-label="Opening the wedding invitation">
      <article className="unfurl-scroll" onAnimationEnd={finishOpening}>
        <div className="scroll-rod scroll-rod-top" aria-hidden="true" />
        <div className="scroll-paper">
          <p className="eyebrow">With the blessings of our families</p>
          <Ornament>❦</Ornament>
          <h1>Tarun Kumar <span>&amp;</span> Sridevi</h1>
          <p className="scroll-invitation-copy">
            Joyfully invite you to join them as they begin their life together.
          </p>
          <p className="scroll-wedding-date">19 — 21 February 2027</p>
          <Ornament>❀</Ornament>
        </div>
        <div className="scroll-rod scroll-rod-bottom" aria-hidden="true" />
      </article>
    </main>
  );
}
