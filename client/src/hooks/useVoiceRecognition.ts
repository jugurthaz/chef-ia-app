import { useState, useRef, useCallback } from "react";

interface UseVoiceRecognitionOptions {
  language?: string;
  onResult?: (transcript: string) => void;
  onError?: (error: string) => void;
}

const languageMap: Record<string, string> = {
  fr: "fr-FR",
  ar: "ar-SA",
  en: "en-US",
};

export function useVoiceRecognition(options: UseVoiceRecognitionOptions = {}) {
  const {
    language = "fr",
    onResult,
    onError,
  } = options;

  const languageCode = languageMap[language] || "fr-FR";

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  const startListening = useCallback(() => {
    // Check browser support
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      const errorMessages: Record<string, string> = {
        fr: "La reconnaissance vocale n'est pas supportée par votre navigateur",
        ar: "التعرف على الكلام غير مدعوم في متصفحك",
        en: "Speech recognition is not supported by your browser",
      };
      onError?.(errorMessages[language] || errorMessages.fr);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.language = languageCode;

    let finalTranscript = "";

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript("");
    };

    recognition.onresult = (event: any) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      setTranscript(finalTranscript || interimTranscript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      const errorMessages: Record<string, Record<string, string>> = {
        fr: {
          "no-speech": "Aucune parole détectée. Veuillez réessayer.",
          default: "Erreur de reconnaissance vocale",
        },
        ar: {
          "no-speech": "لم يتم الكشف عن أي كلام. يرجى المحاولة مرة أخرى.",
          default: "خطأ في التعرف على الكلام",
        },
        en: {
          "no-speech": "No speech detected. Please try again.",
          default: "Speech recognition error",
        },
      };
      
      const langErrors = errorMessages[language] || errorMessages.fr;
      const message = event.error === "no-speech" 
        ? langErrors["no-speech"] 
        : `${langErrors.default}: ${event.error}`;
      
      onError?.(message);
    };

    recognition.onend = () => {
      setIsListening(false);
      if (finalTranscript) {
        onResult?.(finalTranscript.trim());
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [language, languageCode, onResult, onError]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
  }, []);

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}
