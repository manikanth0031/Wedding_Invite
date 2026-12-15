import Ornament from './Ornament.jsx';

const photos = [
  {
    src: `${import.meta.env.BASE_URL}images/wedding-photos/ganesh.jpg`,
    alt: 'Traditional devotional artwork',
    caption: 'Auspicious beginnings',
    className: 'prelude-ganesha',
  },
  {
    src: `${import.meta.env.BASE_URL}images/wedding-photos/Venkateshwara.jpg`,
    alt: 'Traditional devotional artwork',
    caption: 'A cherished tradition',
  },
];

export default function InvitationPrelude({ onOpen }) {
  return (
    <main className="invitation-prelude" aria-live="polite">
      <div className="prelude-grain" aria-hidden="true" />
      <div className="prelude-scene">
        <div className="prelude-frame">
          <div className="prelude-halo" aria-hidden="true" />
          <p className="prelude-mantra" lang="sa">॥ श्री गणेशाय नमः ॥</p>
          <div className="prelude-photo-pair">
            {photos.map((photo) => (
              <figure className="prelude-photo-card" key={photo.caption}>
                <div className="prelude-photo-frame">
                  <img className={photo.className} src={photo.src} alt={photo.alt} />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <Ornament>❈</Ornament>
          <button className="button button-filled prelude-open" type="button" onClick={onOpen}>
            Open Invitation <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <span className="prelude-corner prelude-corner-top" aria-hidden="true">❦</span>
      <span className="prelude-corner prelude-corner-bottom" aria-hidden="true">❦</span>
    </main>
  );
}
