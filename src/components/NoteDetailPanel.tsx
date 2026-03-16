"use client";

import { useState } from "react";
import {
  X,
  MapPin,
  Calendar,
  Wrench,
  Volume2,
  Send,
  CheckCircle,
  Pin,
} from "lucide-react";
import type { ShiftNote } from "@/lib/data";

const priorityStyles: Record<string, string> = {
  Critical: "bg-red-500 text-white",
  High: "bg-orange-400 text-white",
  Normal: "bg-green-500 text-white",
  Low: "bg-gray-200 text-gray-700",
};

const statusStyles: Record<string, string> = {
  Open: "bg-blue-500 text-white",
  "In Progress": "bg-orange-300 text-white",
  Resolved: "bg-green-500 text-white",
};

const categoryStyles: Record<string, string> = {
  Safety: "bg-blue-600 text-white",
  Maintenance: "bg-gray-700 text-white",
  Equipment: "bg-blue-600 text-white",
  Inventory: "bg-gray-700 text-white",
  Customer: "bg-blue-600 text-white",
};

const shiftColors: Record<string, string> = {
  Day: "bg-teal-500 text-white",
  Evening: "bg-orange-500 text-white",
  Night: "bg-blue-700 text-white",
  Weekend: "bg-purple-500 text-white",
};

interface NoteDetailPanelProps {
  note: ShiftNote;
  onClose: () => void;
}

export default function NoteDetailPanel({
  note,
  onClose,
}: NoteDetailPanelProps) {
  const [newComment, setNewComment] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-lg bg-white shadow-2xl animate-slide-in-right flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900">Note Details</h2>
            {note.isPinned && (
              <Pin className="w-4 h-4 text-teal-400 rotate-45" />
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* Author */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-12 h-12 ${note.author.avatarColor} rounded-full flex items-center justify-center text-white font-semibold shadow-sm`}
              >
                {note.author.initials}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-gray-900">
                    {note.author.name}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded border border-gray-200 text-gray-500 bg-gray-50">
                    {note.author.role}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${shiftColors[note.author.shift]}`}
                  >
                    {note.author.shift}
                  </span>
                </div>
                <span className="text-sm text-gray-400">{note.createdAt}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              <span
                className={`text-xs px-2.5 py-1 rounded font-medium ${priorityStyles[note.priority]}`}
              >
                {note.priority}
              </span>
              <span
                className={`text-xs px-2.5 py-1 rounded font-medium ${statusStyles[note.status]}`}
              >
                {note.status}
              </span>
              {note.categories.map((cat) => (
                <span
                  key={cat}
                  className={`text-xs px-2.5 py-1 rounded ${categoryStyles[cat]}`}
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Voice note indicator */}
            {note.hasVoiceNote && (
              <div className="flex items-center gap-3 bg-teal-50 rounded-xl p-4 mb-4">
                <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Volume2 className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-teal-800">
                    Voice Note Attached
                  </p>
                  <p className="text-xs text-teal-600">
                    AI-transcribed from voice recording
                  </p>
                </div>
                <div className="flex gap-0.5 items-end h-6">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-teal-400 rounded-full waveform-bar"
                      style={{
                        animationDelay: `${i * 0.12}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-gray-800 leading-relaxed">{note.content}</p>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {note.location && (
                <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{note.location}</span>
                </div>
              )}
              {note.equipmentId && (
                <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  <Wrench className="w-4 h-4 text-gray-400" />
                  <span>{note.equipmentId}</span>
                </div>
              )}
              {note.dueDate && (
                <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>Due: {note.dueDate}</span>
                </div>
              )}
              {note.acknowledged > 0 && (
                <div className="flex items-center gap-2 text-sm text-teal-600 bg-teal-50 rounded-lg p-3">
                  <CheckCircle className="w-4 h-4" />
                  <span>{note.acknowledged} acknowledged</span>
                </div>
              )}
            </div>

            {/* Comments Section */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4">
                Comments ({note.comments.length})
              </h3>

              {note.comments.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-6">
                  No comments yet. Start the conversation.
                </p>
              ) : (
                <div className="space-y-4">
                  {note.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div
                        className={`w-8 h-8 ${comment.author.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}
                      >
                        {comment.author.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">
                            {comment.author.name}
                          </span>
                          <span className="text-xs text-gray-400">
                            {comment.createdAt}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-0.5">
                          {comment.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comment Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              SC
            </div>
            <div className="flex-1 relative">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="w-full px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white pr-10"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newComment.trim()) {
                    setNewComment("");
                  }
                }}
              />
              <button
                onClick={() => {
                  if (newComment.trim()) setNewComment("");
                }}
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-colors ${
                  newComment.trim()
                    ? "text-teal-500 hover:bg-teal-50"
                    : "text-gray-300"
                }`}
                disabled={!newComment.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
