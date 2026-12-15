import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const LOOP_START = 90;
const LOOP_END = 112;
const musicSource = `${import.meta.env.BASE_URL}images/wedding-photos/${encodeURI(
  'Seetha Kalyanam Lyrical _ Ranarangam Songs _ Sharwanand, Kalyani Priyadarshan _ Sudheer Varma.mp3',
)}`;

const MusicControl = forwardRef(function MusicControl({ visible }, ref) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  const audio = useRef(null);
  const starting = useRef(false);

  function handleLoadedMetadata() {
    if (starting.current && audio.current) {
      audio.current.currentTime = LOOP_START;
    }
  }

  async function startMusic() {
    if (starting.current || !audio.current?.paused) return;
    starting.current = true;
    setError('');
    try {
      if (audio.current.currentTime < LOOP_START || audio.current.currentTime >= LOOP_END) {
        audio.current.currentTime = LOOP_START;
      }
      await audio.current.play();
      setPlaying(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not start the music.');
    } finally {
      starting.current = false;
    }
  }

  useImperativeHandle(ref, () => ({ start: startMusic }), [startMusic]);

  function pauseMusic() {
    audio.current?.pause();
    setPlaying(false);
  }

  function keepMusicInLoop() {
    if (audio.current?.currentTime >= LOOP_END) {
      audio.current.currentTime = LOOP_START;
    }
  }

  return (
    <div className={visible ? 'music-control' : undefined}>
      <audio
        ref={audio}
        src={musicSource}
        hidden
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={keepMusicInLoop}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setError('Could not load the wedding music.')}
      />
      {visible && (
        <>
          <button className="music-button" type="button" onClick={pauseMusic} aria-pressed={playing} disabled={!playing}>
            <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
            {playing ? 'Pause music' : 'Music paused'}
          </button>
          {error && <span className="music-error" role="status">{error}</span>}
        </>
      )}
    </div>
  );
});

export default MusicControl;
