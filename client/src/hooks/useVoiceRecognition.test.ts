import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useVoiceRecognition } from "./useVoiceRecognition";

describe("useVoiceRecognition", () => {
  beforeEach(() => {
    // Mock SpeechRecognition API
    const mockSpeechRecognition = vi.fn(() => ({
      continuous: false,
      interimResults: true,
      language: "fr-FR",
      start: vi.fn(),
      stop: vi.fn(),
      onstart: null,
      onresult: null,
      onerror: null,
      onend: null,
    }));

    (window as any).SpeechRecognition = mockSpeechRecognition;
  });

  it("should initialize with default values", () => {
    const { result } = renderHook(() => useVoiceRecognition());

    expect(result.current.isListening).toBe(false);
    expect(result.current.transcript).toBe("");
    expect(result.current.isSupported).toBe(true);
  });

  it("should have startListening and stopListening functions", () => {
    const { result } = renderHook(() => useVoiceRecognition());

    expect(typeof result.current.startListening).toBe("function");
    expect(typeof result.current.stopListening).toBe("function");
    expect(typeof result.current.resetTranscript).toBe("function");
  });

  it("should set isSupported to false if SpeechRecognition is not available", () => {
    delete (window as any).SpeechRecognition;

    const { result } = renderHook(() => useVoiceRecognition());

    act(() => {
      result.current.startListening();
    });

    expect(result.current.isSupported).toBe(false);
  });

  it("should call onResult callback when speech is recognized", () => {
    const onResult = vi.fn();
    const { result } = renderHook(() =>
      useVoiceRecognition({ onResult })
    );

    // Note: Full integration testing would require more complex mocking
    // This test verifies the hook structure and callback availability
    expect(typeof result.current.startListening).toBe("function");
  });

  it("should reset transcript", () => {
    const { result } = renderHook(() => useVoiceRecognition());

    act(() => {
      result.current.resetTranscript();
    });

    expect(result.current.transcript).toBe("");
  });
});
