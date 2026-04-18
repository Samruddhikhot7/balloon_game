import { useEffect, useState } from 'react';
import synth from '../utils/speechSynthesis.js';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function SpeechController({ game, onEnd }) {
  const [status, setStatus] = useState('Speak now');

  useEffect(() => {
    if (!SpeechRecognition) {
      setStatus('Speech recognition not supported');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const result = event.results[event.results.length - 1][0].transcript;
      const text = result.trim().toLowerCase();
      const match = game.matchSpeech(text);

      if (match === 'correct') {
        setStatus('Correct!');
        synth.speak('Correct!');
        game.correctAnswer();
      } else if (match === 'wrong') {
        setStatus(`Try again, this is ${game.activeLetter}`);
        synth.speak(`Try again, this is letter ${game.activeLetter}`);
        game.wrongAnswer();
      }

      if (game.isComplete) {
        onEnd();
      }
    };

    recognition.onerror = () => {
      setStatus('Listening...');
    };

    recognition.onend = () => {
      recognition.start();
    };

    recognition.start();
    synth.speak('Say the letter shown on the balloon');

    return () => {
      recognition.onend = null;
      recognition.stop();
    };
  }, [game, onEnd]);

  return (
    <div className="balloon-card">
      <div className="status-chip">{status}</div>
      <p style={{ marginTop: '14px', fontSize: '1rem', color: '#5b4b71' }}>
        Your voice drives the game. No typing needed.
      </p>
    </div>
  );
}
