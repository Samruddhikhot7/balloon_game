# Dyslexia Balloon Speech Game

A React + Vite educational game for dyslexic learners that uses speech recognition and text-to-speech.

## Setup

1. `npm install`
2. `npm run dev`

Then open the local Vite URL shown in the terminal.

## Gameplay

- Speak the letter shown inside the balloon.
- Correct speech pops the balloon and advances to the next letter.
- Incorrect speech returns the letter to the queue for repetition.
- Progress, accuracy, and repeated attempts are tracked.

## Compatibility

- This game uses the Web Speech API.
- Best supported in Chrome / Chromium-based browsers.
- Microphone access must be granted for speech recognition to work.

## Project Structure

- `src/App.jsx` — main application flow
- `src/components/GameArea.jsx` — game screen with balloon and feedback
- `src/components/Balloon.jsx` — balloon display component
- `src/components/ScoreBoard.jsx` — progress tracking UI
- `src/components/EndScreen.jsx` — completion screen
- `src/hooks/useGameLogic.js` — alphabet queue and progress logic
- `src/hooks/useSpeechRecognition.js` — continuous Web Speech API listener
- `src/utils/speechSynthesis.js` — text-to-speech helper
