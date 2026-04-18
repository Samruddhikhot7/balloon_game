import { useEffect, useState } from 'react';
import Balloon from './Balloon.jsx';
import ScoreBoard from './ScoreBoard.jsx';
import useSpeechRecognition from '../hooks/useSpeechRecognition.js';
import synth from '../utils/speechSynthesis.js';

const phoneticMap = {
  a: ['a', 'ay'],
  b: ['b', 'bee', 'be', 'bi'],
  c: ['c', 'see', 'sea'],
  d: ['d', 'dee'],
  e: ['e', 'ee'],
  f: ['f', 'ef'],
  g: ['g', 'gee'],
  h: ['h', 'aitch'],
  i: ['i', 'eye'],
  j: ['j', 'jay'],
  k: ['k', 'kay'],
  l: ['l', 'el'],
  m: ['m', 'em'],
  n: ['n', 'en'],
  o: ['o', 'oh'],
  p: ['p', 'pee', 'pea'],
  q: ['q', 'cue'],
  r: ['r', 'are'],
  s: ['s', 'ess'],
  t: ['t', 'tee'],
  u: ['u', 'you'],
  v: ['v', 'vee'],
  w: ['w', 'double you'],
  x: ['x', 'ex'],
  y: ['y', 'why'],
  z: ['z', 'zed', 'zee'],
};

function normalizeText(value) {
  return value?.toLowerCase().trim() ?? '';
}

function matchesLetter(spoken, letter) {
  const normalizedSpoken = normalizeText(spoken);
  const target = normalizeText(letter);

  if (!normalizedSpoken || !target) return false;
  if (normalizedSpoken === target) return true;
  return phoneticMap[target]?.includes(normalizedSpoken);
}

export default function GameArea({ game, onEnd }) {
  const [feedback, setFeedback] = useState('Speak now');
  const [lastTranscript, setLastTranscript] = useState('');
  const [popped, setPopped] = useState(false);
  const { supported, transcript, startListening, stopListening, isListening, error } = useSpeechRecognition();

  const activeLetter = game.currentLetter || game.activeLetter || '';
  const promptText = supported ? (isListening ? 'Listening…' : 'Speak now') : 'Voice recognition unavailable';

  useEffect(() => {
    if (!supported) {
      setFeedback('Speech recognition not supported');
      return;
    }

    setFeedback('Listening...');
    startListening();
    synth.speak(`Speak now. Say the letter ${activeLetter}`);

    return () => {
      stopListening();
    };
  }, [supported, activeLetter, startListening, stopListening]);

  useEffect(() => {
    if (!supported || !transcript || transcript === lastTranscript || !activeLetter) return;

    setLastTranscript(transcript);

    if (matchesLetter(transcript, activeLetter)) {
      setFeedback('Correct!');
      setPopped(true);
      synth.speak('Correct!');
      game.nextLetter(true);

      if (game.correctCount + 1 >= game.totalLetters) {
        stopListening();
        onEnd();
        return;
      }

      setTimeout(() => {
        setPopped(false);
        setFeedback('Speak now');
        synth.speak(`Say the letter ${game.currentLetter || game.activeLetter}`);
      }, 420);
      return;
    }

    setFeedback(`Try again, this is ${activeLetter}`);
    synth.speak(`Try again, this is letter ${activeLetter}`);
    game.nextLetter(false);
  }, [supported, transcript, activeLetter, lastTranscript, game, onEnd, stopListening]);

  return (
    <main className="game-screen">
      <section className="game-board">
        <ScoreBoard game={game} />

        <div className="balloon-wrapper">
          <Balloon letter={activeLetter} active={Boolean(activeLetter)} popped={popped} />
        </div>

        <div className="speech-status-card">
          <h2>{feedback}</h2>
          <p>{activeLetter ? `Say the letter ${activeLetter}` : 'Preparing the next letter...'}</p>
          <div className="status-chip">{promptText}</div>
          {error && (
            <div className="status-chip" style={{ background: '#ffe6ea', color: '#9d2e54' }}>
              {error}
            </div>
          )}
          {transcript && (
            <div className="transcript-feedback">You said: “{transcript}”</div>
          )}
        </div>
      </section>
    </main>
  );
}
