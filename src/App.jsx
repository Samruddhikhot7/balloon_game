import { useState } from 'react';
import GameArea from './components/GameArea.jsx';
import Instructions from './components/Instructions.jsx';
import EndScreen from './components/EndScreen.jsx';
import useGameLogic from './hooks/useGameLogic.js';

function App() {
  const [screen, setScreen] = useState('welcome');
  const game = useGameLogic();

  return (
    <div className="app-shell">
      {screen === 'welcome' && (
        <section className="welcome-screen">
          <h1>Dyslexia Balloon Speech Game</h1>
          <p>Learn letters with speech and gentle repetition.</p>
          <div className="button-row">
            <button onClick={() => setScreen('instructions')}>Instructions</button>
            <button onClick={() => setScreen('game')}>Start Game</button>
          </div>
        </section>
      )}

      {screen === 'instructions' && (
        <Instructions onBack={() => setScreen('welcome')} />
      )}

      {screen === 'game' && (
        <GameArea game={game} onEnd={() => setScreen('end')} />
      )}

      {screen === 'end' && (
        <EndScreen
          score={game.score}
          mastered={game.masteredLetters}
          onRestart={() => {
            game.resetGame();
            setScreen('welcome');
          }}
        />
      )}
    </div>
  );
}

export default App;
