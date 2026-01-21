import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Camera, Upload, Loader2, AlertCircle, CheckCircle, X } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface ImageUploadProps {
  onIngredientsDetected: (ingredients: string[]) => void;
  disabled?: boolean;
}

export function ImageUpload({
  onIngredientsDetected,
  disabled = false,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState<"success" | "error">("success");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const analyzeImageMutation = trpc.images.analyzeImage.useMutation();

  const handleImageSelected = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setFeedbackType("error");
      setFeedbackMessage("Veuillez sélectionner une image valide");
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 3000);
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload and analyze
    try {
      // For now, we'll use the data URL directly
      // In production, you'd upload to S3 first
      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });

      // Call the analysis endpoint
      const result = await analyzeImageMutation.mutateAsync({
        imageUrl: dataUrl,
      });

      onIngredientsDetected(result.ingredients);
      setFeedbackType("success");
      setFeedbackMessage(
        `${result.ingredients.length} ingrédient(s) détecté(s): ${result.ingredients.join(", ")}`
      );
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 5000);
    } catch (error) {
      console.error("Image analysis failed:", error);
      setFeedbackType("error");
      setFeedbackMessage(
        "Impossible d'analyser l'image. Veuillez réessayer."
      );
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 3000);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageSelected(file);
    }
  };

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageSelected(file);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  return (
    <div className="space-y-3">
      {/* Buttons */}
      <div className="flex gap-2 flex-wrap">
        <Button
          onClick={() => cameraInputRef.current?.click()}
          disabled={disabled || analyzeImageMutation.isPending}
          variant="outline"
          className="px-4 py-2 flex items-center gap-2 hover:bg-orange-50 hover:border-orange-300"
        >
          <Camera className="w-5 h-5 text-orange-600" />
          <span className="text-sm">Appareil photo</span>
        </Button>

        <Button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || analyzeImageMutation.isPending}
          variant="outline"
          className="px-4 py-2 flex items-center gap-2 hover:bg-orange-50 hover:border-orange-300"
        >
          <Upload className="w-5 h-5 text-orange-600" />
          <span className="text-sm">Importer une photo</span>
        </Button>
      </div>

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleCameraCapture}
        className="hidden"
      />

      {/* Preview */}
      {preview && (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg border-2 border-orange-200"
          />
          <button
            onClick={clearPreview}
            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Loading state */}
      {analyzeImageMutation.isPending && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
          <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
          <p className="text-sm text-blue-700 font-medium">
            Analyse de l'image en cours...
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
    </div>
  );
}
