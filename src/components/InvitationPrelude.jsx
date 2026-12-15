import Ornament from './Ornament.jsx';

const photos = [
  {
    src: `${import.meta.env.BASE_URL}images/wedding-photos/ganesh.jpg`,
    alt: 'Photo of Lord Ganesha',
    caption: 'Lord Ganesha',
  },
  {
    src: `${import.meta.env.BASE_URL}images/wedding-photos/Venkateshwara.jpg`,
    alt: 'Photo of Lord Venkateswara',
    caption: 'Lord Venkateswara',
  },
];

export default function InvitationPrelude({ onOpen }) {
  return (
    <main className="invitation-prelude" aria-live="polite">
      <div className="prelude-grain" aria-hidden="true" />
      <div className="prelude-scene">
        <div className="prelude-frame">
          <div className="prelude-halo" aria-hidden="true" />
          <p className="prelude-overline">A sacred beginning</p>
          <p className="prelude-mantra">Shree Ganeshaya Namah</p>
          <h1 className="prelude-title">May every beginning be blessed</h1>
          <p className="prelude-prompt">With the blessings of our beloved deities</p>
          <div className="prelude-photo-pair">
            {photos.map((photo) => (
              <figure className="prelude-photo-card" key={photo.caption}>
                <div className="prelude-photo-frame">
                  <img src={photo.src} alt={photo.alt} />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="prelude-couple">Tarun Kumar <span>&amp;</span> Sridevi</p>
          <p className="prelude-date">19 — 21 February 2027</p>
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
