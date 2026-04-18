import { useMemo, useState } from 'react';
import buildAlphabetQueue from '../utils/alphabetQueue.js';

export default function useGameLogic() {
  const initialQueue = useMemo(() => buildAlphabetQueue(), []);
  const [queue, setQueue] = useState(initialQueue);
  const [masteredLetters, setMasteredLetters] = useState([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [repeatedAttempts, setRepeatedAttempts] = useState(0);

  const currentLetter = queue[0] || '';
  const totalLetters = 26;
  const progress = Math.round((correctCount / totalLetters) * 100);
  const isComplete = correctCount >= totalLetters;

  const resetGame = () => {
    const newQueue = buildAlphabetQueue();
    setQueue(newQueue);
    setMasteredLetters([]);
    setCorrectCount(0);
    setTotalAttempts(0);
    setRepeatedAttempts(0);
  };

  const nextLetter = (isCorrect = false) => {
    setTotalAttempts((value) => value + 1);

    setQueue((prevQueue) => {
      if (prevQueue.length === 0) return prevQueue;
      const [first, ...rest] = prevQueue;

      if (isCorrect) {
        setCorrectCount((count) => count + 1);
        setMasteredLetters((letters) => [...letters, first]);
        return rest;
      }

      setRepeatedAttempts((value) => value + 1);
      return [...rest, first];
    });
  };

  return {
    currentLetter,
    activeLetter: currentLetter,
    queue,
    masteredLetters,
    correctCount,
    score: correctCount,
    totalAttempts,
    repeatedAttempts,
    totalLetters,
    progress,
    isComplete,
    nextLetter,
    resetGame,
  };
}
