import Ornament from './Ornament.jsx';
import { placeholderImage } from '../data/weddingData.js';

const portraits = [
  { role: 'The Groom', name: 'Tarun Kumar', className: 'groom' },
  { role: 'The Bride', name: 'Sridevi', className: 'bride' },
];

export default function Couple() {
  return (
    <section className="section couple-section" id="couple">
      <div className="section-inner">
        <p className="eyebrow">Two hearts, one journey</p>
        <h2 className="section-title">The Couple</h2>
        <Ornament>❀</Ornament>
        <div className="couple-grid">
          {portraits.map((person) => (
            <article className={`person-card ${person.className}`} key={person.role}>
              <div className="portrait-frame">
                <img src={placeholderImage} alt={`Photo placeholder for ${person.name}`} />
                <span className="portrait-caption">Your photograph here</span>
              </div>
              <p className="eyebrow">{person.role}</p>
              <h3>{person.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
