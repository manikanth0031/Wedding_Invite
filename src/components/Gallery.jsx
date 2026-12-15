import { useEffect, useState } from 'react';
import { galleryPhotos } from '../data/weddingData.js';
import Ornament from './Ornament.jsx';

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelected(null);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selected]);

  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-inner">
        <p className="eyebrow">Little glimpses of forever</p>
        <h2 className="section-title">Our Gallery</h2>
        <Ornament>❀</Ornament>
        <div className="gallery-grid">
          {galleryPhotos.map((photo, index) => (
            <button
              className={`gallery-tile gallery-tile-${index + 1}`}
              key={`${photo.label}-${index}`}
              type="button"
              onClick={() => setSelected(photo)}
              aria-label={`Open photo: ${photo.label}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span>{photo.label}</span>
            </button>
          ))}
        </div>
      </div>
      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.label} onClick={() => setSelected(null)}>
          <button className="lightbox-close" type="button" aria-label="Close photo" onClick={() => setSelected(null)}>×</button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={selected.src} alt={selected.alt} />
            <figcaption>{selected.label}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
