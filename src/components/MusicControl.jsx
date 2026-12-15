import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const notes = [392, 493.88, 587.33, 493.88, 440, 523.25, 659.25, 523.25];

const MusicControl = forwardRef(function MusicControl({ visible }, ref) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  const audioContext = useRef(null);
  const interval = useRef(null);
  const noteIndex = useRef(0);
  const starting = useRef(false);

  useEffect(() => () => {
    window.clearInterval(interval.current);
    void audioContext.current?.close();
  }, []);

  function playNote() {
    const context = audioContext.current;
    if (!context || context.state !== 'running') return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime;
    oscillator.type = 'sine';
    oscillator.frequency.value = notes[noteIndex.current % notes.length];
    noteIndex.current += 1;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.035, start + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.62);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.65);
  }

  async function startMusic() {
    if (starting.current || interval.current) return;
    starting.current = true;
    setError('');
    try {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) throw new Error('Audio playback is not supported in this browser.');
      audioContext.current ??= new AudioContextConstructor();
      await audioContext.current.resume();
      playNote();
      interval.current = window.setInterval(playNote, 720);
      setPlaying(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not start the music.');
    } finally {
      starting.current = false;
    }
  }

  useImperativeHandle(ref, () => ({ start: startMusic }), [startMusic]);

  async function toggleMusic() {
    if (!playing) {
      await startMusic();
      return;
    }
    window.clearInterval(interval.current);
    interval.current = null;
    setPlaying(false);
    try {
      await audioContext.current?.suspend();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not pause the music.');
    }
  }

  if (!visible) return null;

  return (
    <div className="music-control">
      <button className="music-button" type="button" onClick={toggleMusic} aria-pressed={playing}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
        {playing ? 'Pause music' : 'Play music'}
      </button>
      {error && <span className="music-error" role="status">{error}</span>}
    </div>
  );
});

export default MusicControl;
