export default function ScoreBoard({ game }) {
  const accuracy = game.totalAttempts
    ? Math.round((game.correctCount / game.totalAttempts) * 100)
    : 100;

  return (
    <div className="balloon-card score-card">
      <div className="score-row">
        <div>
          <div className="score-label">Mastered</div>
          <div className="score-value">{game.correctCount}</div>
        </div>
        <div>
          <div className="score-label">Attempts</div>
          <div className="score-value">{game.totalAttempts}</div>
        </div>
      </div>

      <div className="progress-bar" aria-label="progress">
        <div className="progress-fill" style={{ width: `${game.progress}%` }} />
      </div>
      <div className="progress-meta">
        <span>{game.progress}% complete</span>
        <span>{accuracy}% accuracy</span>
      </div>

      <div className="status-chip">Repeated attempts: {game.repeatedAttempts}</div>
      <p className="score-note">
        Every wrong letter returns to the queue so you can practice again.
      </p>
    </div>
  );
}
