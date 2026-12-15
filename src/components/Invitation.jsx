import Ornament from './Ornament.jsx';

export default function Invitation() {
  return (
    <section className="section invitation-section" id="invitation">
      <div className="section-inner invitation-card" id="story">
        <p className="eyebrow">A celebration of love</p>
        <h2 className="section-title">You are warmly invited</h2>
        <Ornament />
        <p className="invitation-copy">
          With the blessings of our elders and the love of our family and friends, we joyfully invite you to celebrate the wedding ceremonies of Tarun Kumar and Sridevi. Your presence and blessings will make our special occasions even more memorable.
        </p>
        <p className="invitation-signoff">With love and gratitude</p>
      </div>
    </section>
  );
}
