import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Mic, Square, AlertCircle, CheckCircle } from "lucide-react";
import { useVoiceRecognition } from "@/hooks/useVoiceRecognition";
import { useLanguage } from "@/contexts/LanguageContext";

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  disabled?: boolean;
}

export function VoiceInput({ onTranscript, disabled = false }: VoiceInputProps) {
  const { language, t } = useLanguage();
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState<"success" | "error">("success");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const { isListening, transcript, isSupported, startListening, stopListening } =
    useVoiceRecognition({
      language,
      onResult: (text) => {
        onTranscript(text);
        setFeedbackType("success");
        setFeedbackMessage(`${t("ingredients.detected")} "${text}"`);
        setShowFeedback(true);
        setTimeout(() => setShowFeedback(false), 3000);
      },
      onError: (error) => {
        setFeedbackType("error");
        setFeedbackMessage(error);
        setShowFeedback(true);
        setTimeout(() => setShowFeedback(false), 3000);
      },
    });

  if (!isSupported) {
    return (
      <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <AlertCircle className="w-5 h-5 text-yellow-600" />
        <span className="text-sm text-yellow-700">
          {t("ingredients.unsupported")}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {!isListening ? (
          <Button
            onClick={startListening}
            disabled={disabled}
            variant="outline"
            className="px-4 py-2 flex items-center gap-2 hover:bg-orange-50 hover:border-orange-300"
          >
            <Mic className="w-5 h-5 text-orange-600" />
            <span className="text-sm">{t("ingredients.voice")}</span>
          </Button>
        ) : (
          <Button
            onClick={stopListening}
            variant="destructive"
            className="px-4 py-2 flex items-center gap-2 animate-pulse"
          >
            <Square className="w-5 h-5" />
            <span className="text-sm">{t("ingredients.stop")}</span>
          </Button>
        )}
      </div>

      {/* Transcription Display */}
      {transcript && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-700">
            <strong>{t("ingredients.transcription")}</strong> {transcript}
          </p>
        </div>
      )}

      {/* Feedback Messages */}
      {showFeedback && (
        <div
          className={`p-3 rounded-lg border flex items-start gap-2 ${
            feedbackType === "success"
              ? "bg-green-50 border-green-200"
              : "bg-red-50 border-red-200"
          }`}
        >
          {feedbackType === "success" ? (
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          )}
          <p
            className={`text-sm ${
              feedbackType === "success" ? "text-green-700" : "text-red-700"
            }`}
          >
            {feedbackMessage}
          </p>
        </div>
      )}

      {/* Listening Indicator */}
      {isListening && (
        <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-orange-600 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-orange-600 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-orange-600 rounded-full animate-bounce delay-200" />
          </div>
          <p className="text-sm text-orange-700 font-medium">
            {t("ingredients.listening")}
          </p>
        </div>
      )}
    </div>
  );
}
