export default function Instructions({ onBack }) {
  return (
    <section className="instructions-screen">
      <h1>How to Play</h1>
      <ul>
        <li>Watch the balloon and say the letter aloud.</li>
        <li>Only correct speech pops the balloon.</li>
        <li>Wrong answers return the letter to the queue.</li>
        <li>Listen to spoken feedback and try again.</li>
      </ul>
      <div className="button-row">
        <button onClick={onBack}>Back</button>
      </div>
    </section>
  );
}
