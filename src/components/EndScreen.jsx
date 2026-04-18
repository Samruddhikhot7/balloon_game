import { useEffect } from 'react';
import synth from '../utils/speechSynthesis.js';

export default function EndScreen({ score, mastered, onRestart }) {
  useEffect(() => {
    const message = score >= 26
      ? 'Amazing! You mastered every letter!'
      : `Great work! You mastered ${score} letters.`;

    synth.speak(`${message} Tap retry to play again.`);
  }, [score]);

  return (
    <section className="end-screen">
      <h1>Great Job!</h1>
      <p className="end-metrics">Final score: {score} / 26</p>
      <p className="end-copy">Letters mastered: {mastered.length ? mastered.join(', ') : 'None yet'}</p>
      <div className="button-row">
        <button onClick={onRestart}>Try again</button>
      </div>
    </section>
  );
}
