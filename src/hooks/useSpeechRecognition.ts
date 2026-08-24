import { useState, useEffect, useRef, useCallback } from 'react';

// Declare Web Speech API types for TypeScript
interface IWindow extends Window {
  webkitSpeechRecognition?: any;
  SpeechRecognition?: any;
}

export interface UseSpeechRecognitionOptions {
  language?: 'en-US' | 'hi-IN';
  continuous?: boolean;
  interimResults?: boolean;
  onResult?: (finalTranscript: string) => void;
  onError?: (error: string) => void;
}

export function useSpeechRecognition({
  language = 'en-US',
  continuous = false,
  interimResults = true,
  onResult,
  onError,
}: UseSpeechRecognitionOptions = {}) {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [finalTranscript, setFinalTranscript] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);

  const recognitionRef = useRef<any>(null);
  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);

  // Keep refs up to date
  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    const win = typeof window !== 'undefined' ? (window as unknown as IWindow) : null;
    const SpeechRecognitionAPI = win?.SpeechRecognition || win?.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setIsSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = continuous;
      recognition.interimResults = interimResults;
      recognition.lang = language;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event: any) => {
        let currentInterim = '';
        let currentFinal = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptChunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            currentFinal += transcriptChunk;
          } else {
            currentInterim += transcriptChunk;
          }
        }

        if (currentInterim) {
          setInterimTranscript(currentInterim);
        }

        if (currentFinal) {
          const trimmedFinal = currentFinal.trim();
          setFinalTranscript(trimmedFinal);
          setInterimTranscript('');
          if (onResultRef.current) {
            onResultRef.current(trimmedFinal);
          }
        }
      };

      recognition.onerror = (event: any) => {
        const errType = event.error || 'speech_recognition_error';
        console.warn('SpeechRecognition error:', errType);
        
        let userMessage = 'Voice recognition error.';
        if (errType === 'not-allowed' || errType === 'service-not-allowed') {
          userMessage = 'Microphone permission denied. Please allow microphone access in browser settings.';
        } else if (errType === 'no-speech') {
          userMessage = 'No speech detected. Please try speaking closer to the microphone.';
        } else if (errType === 'audio-capture') {
          userMessage = 'No microphone was found or microphone is busy.';
        } else if (errType === 'network') {
          userMessage = 'Network error occurred during speech processing.';
        }

        setError(userMessage);
        setIsListening(false);
        if (onErrorRef.current) {
          onErrorRef.current(userMessage);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } catch (err) {
      console.error('Failed to initialize SpeechRecognition:', err);
      setIsSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, [continuous, interimResults, language]);

  const startListening = useCallback(() => {
    setError(null);
    setInterimTranscript('');
    setFinalTranscript('');

    if (!recognitionRef.current) {
      setError('Voice recognition is not supported in this browser. Use Chrome, Edge, or the text command bar.');
      return;
    }

    try {
      recognitionRef.current.lang = language;
      recognitionRef.current.start();
    } catch (err: any) {
      // If already started or aborting
      if (err.name !== 'InvalidStateError') {
        console.warn('Error starting speech recognition:', err);
      }
    }
  }, [language]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.warn('Error stopping speech recognition:', err);
      }
    }
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setInterimTranscript('');
    setFinalTranscript('');
    setError(null);
  }, []);

  return {
    isListening,
    interimTranscript,
    finalTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}
