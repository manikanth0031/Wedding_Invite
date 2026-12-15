import { useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Invitation from './components/Invitation.jsx';
import Couple from './components/Couple.jsx';
import Events from './components/Events.jsx';
import Countdown from './components/Countdown.jsx';
import RSVP from './components/RSVP.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import MusicControl from './components/MusicControl.jsx';
import InvitationPrelude from './components/InvitationPrelude.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';
import ScrollUnfurl from './components/ScrollUnfurl.jsx';

export default function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [unfurling, setUnfurling] = useState(false);
  const musicControl = useRef(null);

  function openInvitation() {
    musicControl.current?.start();
    setUnfurling(true);
  }

  return (
    <>
      {invitationOpened ? (
        <>
          <Navbar />
          <main>
            <Hero />
            <ScrollReveal><Invitation /></ScrollReveal>
            <ScrollReveal><Couple /></ScrollReveal>
            <ScrollReveal><Events /></ScrollReveal>
            <ScrollReveal><Countdown /></ScrollReveal>
            <ScrollReveal><RSVP /></ScrollReveal>
            <ScrollReveal><Contact /></ScrollReveal>
          </main>
          <Footer />
        </>
      ) : unfurling ? (
        <ScrollUnfurl onComplete={() => setInvitationOpened(true)} />
      ) : (
        <InvitationPrelude onOpen={openInvitation} />
      )}
      <MusicControl ref={musicControl} visible={invitationOpened} />
    </>
  );
}
