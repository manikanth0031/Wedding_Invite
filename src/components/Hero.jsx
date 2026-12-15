import Ornament from './Ornament.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-frame">
        <p className="eyebrow hero-eyebrow">Together with our families</p>
        <span className="hero-lotus" aria-hidden="true">❀</span>
        <p className="hero-welcome">With joyful hearts, we invite you</p>
        <h1 id="hero-title">Tarun Kumar <span>&amp;</span><br />Sridevi</h1>
        <Ornament>❦</Ornament>
        <p className="hero-date">19 <i>—</i> 21 February 2027</p>
        <a className="button button-outline hero-cta" href="#invitation">Read our invitation</a>
      </div>
      <a className="scroll-cue" href="#invitation" aria-label="Scroll to the invitation">
        <span>Scroll to discover</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
