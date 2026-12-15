import { useEffect, useRef } from 'react';
import Ornament from './Ornament.jsx';

export default function ScrollUnfurl({ onComplete }) {
  const completed = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(finishOpening, 4500);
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
          <Ornament>❦</Ornament>
          <h1>The Jadhav Parivaar</h1>
          <p className="scroll-invitation-copy">Welcomes You to our celebrations</p>
          <Ornament>❀</Ornament>
        </div>
        <div className="scroll-rod scroll-rod-bottom" aria-hidden="true" />
      </article>
    </main>
  );
}
