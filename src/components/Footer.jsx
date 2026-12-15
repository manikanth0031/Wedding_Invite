export default function Footer() {
  const invitationUrl = typeof window === 'undefined' ? '' : `${window.location.origin}${window.location.pathname}`;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`With Love – Tarun Kumar & Sridevi. Join us for our wedding celebrations, 19–21 February 2027: ${invitationUrl}`)}`;

  return (
    <footer className="site-footer">
      <span className="footer-flower" aria-hidden="true">❀</span>
      <p className="footer-names">With Love – Tarun Kumar &amp; Sridevi</p>
      <p>Thank you for being part of our special journey.</p>
      <a className="share-link" href={shareUrl} target="_blank" rel="noreferrer">
        <span aria-hidden="true">↗</span> Share our invitation on WhatsApp
      </a>
      <small>Made with love · February 2027</small>
    </footer>
  );
}
