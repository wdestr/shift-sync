"use client";

import { useState, useRef, useEffect } from "react";
import {
  X,
  Mic,
  Square,
  Keyboard,
  MapPin,
  AlertTriangle,
  Tag,
} from "lucide-react";
import type { Priority, Category } from "@/lib/data";

interface CreateNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const priorities: Priority[] = ["Critical", "High", "Normal", "Low"];
const categories: Category[] = [
  "Safety",
  "Maintenance",
  "Equipment",
  "Inventory",
  "Customer",
];

const priorityColors: Record<string, string> = {
  Critical: "bg-red-500 text-white",
  High: "bg-orange-400 text-white",
  Normal: "bg-green-500 text-white",
  Low: "bg-gray-200 text-gray-700",
};

export default function CreateNoteModal({
  isOpen,
  onClose,
}: CreateNoteModalProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showTextInput, setShowTextInput] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [selectedPriority, setSelectedPriority] = useState<Priority>("Normal");
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [location, setLocation] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setRecordingTime((t) => t + 1);
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setRecordingTime(0);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRecording]);

  useEffect(() => {
    if (!isOpen) {
      setIsRecording(false);
      setShowTextInput(false);
      setNoteText("");
      setRecordingTime(0);
      setSelectedPriority("Normal");
      setSelectedCategories([]);
      setLocation("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const toggleCategory = (cat: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 bg-teal-500 rounded-full flex items-center justify-center">
              <Mic className="w-3.5 h-3.5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              Create Shift Note
            </h2>
          </div>
          <p className="text-gray-500 text-sm">
            Use voice or text to create a handoff note for your team
          </p>
        </div>

        <div className="px-6 pb-6 space-y-4">
          {/* Voice / Text Input */}
          {!showTextInput ? (
            <div className="border-2 border-dashed border-teal-200 rounded-xl p-6 text-center bg-teal-50/30">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`w-full py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all ${
                  isRecording
                    ? "bg-red-500 hover:bg-red-600 animate-pulse-glow"
                    : "bg-teal-500 hover:bg-teal-600"
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-5 h-5" />
                    Stop Recording - {formatTime(recordingTime)}
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    Start Voice Recording
                  </>
                )}
              </button>
              <p className="text-gray-500 text-sm mt-3">
                {isRecording
                  ? "Recording in progress..."
                  : "Press to record your shift note"}
              </p>
              {isRecording && (
                <div className="flex justify-center gap-1 mt-3 items-end h-6">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-red-400 rounded-full waveform-bar"
                      style={{
                        animationDelay: `${i * 0.08}s`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Type your shift note here... Include any important details for the next shift."
              className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-800 text-sm"
            />
          )}

          {/* Priority Selection */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-2">
              <AlertTriangle className="w-3.5 h-3.5" />
              Priority
            </label>
            <div className="flex gap-2">
              {priorities.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPriority(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedPriority === p
                      ? `${priorityColors[p]} ring-2 ring-offset-1 ring-gray-300`
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-2">
              <Tag className="w-3.5 h-3.5" />
              Categories
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCategories.includes(cat)
                      ? "bg-teal-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-3.5 h-3.5" />
              Location (optional)
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Receiving Area, Zone B"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          {/* Submit */}
          {showTextInput && (
            <button
              onClick={onClose}
              disabled={!noteText.trim()}
              className="w-full py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Submit Note
            </button>
          )}

          {/* Toggle voice/text */}
          <button
            onClick={() => setShowTextInput(!showTextInput)}
            className="flex items-center justify-center gap-2 w-full text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
          >
            {showTextInput ? (
              <>
                <Mic className="w-4 h-4" />
                Switch to voice recording
              </>
            ) : (
              <>
                <Keyboard className="w-4 h-4" />
                Or type manually
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
