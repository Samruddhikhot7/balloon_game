import { useCallback, useEffect, useRef, useState } from 'react';

const SpeechRecognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

export default function useSpeechRecognition() {
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .slice(event.resultIndex)
        .map((result) => result[0].transcript)
        .join(' ')
        .toLowerCase()
        .trim();

      setTranscript(text);
      setError('');
    };

    recognition.onerror = (event) => {
      setError(event.error || 'Speech recognition error');
      setIsListening(false);
      isListeningRef.current = false;
    };

    recognition.onend = () => {
      setIsListening(false);
      if (isListeningRef.current) {
        recognition.start();
        setIsListening(true);
      }
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current || isListeningRef.current) return;

    try {
      recognitionRef.current.start();
      isListeningRef.current = true;
      setIsListening(true);
      setTranscript('');
      setError('');
    } catch (error) {
      setError('Speech recognition could not start');
      console.warn('Speech recognition could not start', error);
    }
  }, []);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current || !isListeningRef.current) return;

    isListeningRef.current = false;
    recognitionRef.current.stop();
    setIsListening(false);
  }, []);

  return {
    supported: Boolean(SpeechRecognition),
    transcript,
    startListening,
    stopListening,
    isListening,
    error,
  };
}
