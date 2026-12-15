import Ornament from './Ornament.jsx';

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner">
        <p className="eyebrow">Celebration details</p>
        <h2 className="section-title">Get in touch</h2>
        <Ornament />
        <p className="contact-copy">For any details on the celebrations, please reach out to Manikanth Jadhav.</p>
        <div className="contact-details">
          <a className="button button-filled contact-whatsapp" href="https://wa.me/919880234502" target="_blank" rel="noreferrer" aria-label="WhatsApp Manikanth Jadhav at 9880234502">
            <svg className="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 3.2a12.3 12.3 0 0 0-10.5 18.7L4 28l6.3-1.6A12.3 12.3 0 1 0 16 3.2Z" />
              <path fill="#fff" d="M20.9 17.5c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.3 8.3 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.6l.5-.6.2-.5a.6.6 0 0 0 0-.5c0-.2-.7-1.7-.9-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3 2 3.1 4.8 4.3c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.6-.4Z" />
            </svg>
            <span><strong>WhatsApp Manikanth</strong><small>9880234502</small></span>
          </a>
        </div>
      </div>
    </section>
  );
}
