import { mapsUrl } from '../data/weddingData.js';
import Ornament from './Ornament.jsx';

export default function Venue() {
  return (
    <section className="section venue-section" id="venue">
      <div className="section-inner">
        <p className="eyebrow">Wedding venue</p>
        <h2 className="section-title">Nandini Kalyana Mantapa</h2>
        <Ornament>✿</Ornament>
        <a className="button button-filled" href={mapsUrl} target="_blank" rel="noreferrer">
          Get Directions <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
