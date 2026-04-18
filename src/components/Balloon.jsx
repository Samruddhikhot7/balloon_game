import React from 'react';

export default function Balloon({ letter, active = false, popped = false, onPop }) {
  return (
    <div className={`balloon-card ${active ? 'balloon-active' : 'balloon-inactive'}`}>
      <button
        type="button"
        className={`balloon ${popped ? 'balloon-pop' : ''}`}
        onClick={active ? onPop : undefined}
        aria-label={active ? `Speak letter ${letter}` : `Letter ${letter}`}
        disabled={!active}
      >
        {letter}
      </button>
      <p className="balloon-note">
        {active ? 'Speak this letter aloud' : 'Next letter will appear soon'}
      </p>
    </div>
  );
}
