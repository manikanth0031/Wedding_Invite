import Ornament from './Ornament.jsx';

export default function Invitation() {
  return (
    <section className="section invitation-section" id="invitation">
      <div className="section-inner invitation-card" id="story">
        <p className="eyebrow">A celebration of love</p>
        <h2 className="section-title">You are warmly invited</h2>
        <Ornament />
        <div className="invitation-copy">
          <p>A special celebration is coming to our family, and our happiness would be incomplete without you! 🎉</p>
          <p>With immense joy, I invite you and your family to join us as my sister, Sridevi, begins a beautiful new journey with Tarun. 💛</p>
          <p>We are looking forward to sharing these precious moments together, surrounded by family, friends, traditions, laughter, and happiness. ✨</p>
          <p>From colourful wedding celebrations to beautiful traditional rituals, every moment will be more special with you by our side.</p>
          <p>Save the dates, bring your smiles, and join us in showering the couple with your love, blessings, and good wishes. Your presence will make our celebration even more memorable! ❤️</p>
        </div>
        <p className="invitation-signoff">With love,<br />Manikanth Jadhav<br />On behalf of our family.</p>
      </div>
    </section>
  );
}
