const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function buildAlphabetQueue() {
  return alphabet
    .map((letter) => ({ letter, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((item) => item.letter);
}
