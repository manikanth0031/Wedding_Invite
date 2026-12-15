import Ornament from './Ornament.jsx';

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner">
        <p className="eyebrow">Questions or wishes?</p>
        <h2 className="section-title">Family &amp; Friends</h2>
        <Ornament />
        <p className="contact-copy">For any celebration details, please reach out to our families.</p>
        <div className="contact-placeholders">
          <p><span>Groom's family</span><strong>Contact details to be added</strong></p>
          <p><span>Bride's family</span><strong>Contact details to be added</strong></p>
        </div>
      </div>
    </section>
  );
}
