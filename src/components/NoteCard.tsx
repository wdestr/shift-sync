"use client";

import {
  MapPin,
  Calendar,
  MessageCircle,
  CheckCircle,
  Pin,
  Wrench,
  Volume2,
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

const borderColors: Record<string, string> = {
  Critical: "border-l-red-500",
  High: "border-l-orange-400",
  Normal: "border-l-blue-500",
  Low: "border-l-gray-300",
};

interface NoteCardProps {
  note: ShiftNote;
  onClick?: () => void;
}

export default function NoteCard({ note, onClick }: NoteCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-gray-200 border-l-4 ${borderColors[note.priority]} p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${onClick ? "cursor-pointer" : ""} group`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 ${note.author.avatarColor} rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-sm`}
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
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-sm text-gray-400">{note.createdAt}</span>
              {note.hasVoiceNote && (
                <span className="flex items-center gap-1 text-xs text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded">
                  <Volume2 className="w-3 h-3" />
                  Voice
                </span>
              )}
            </div>
          </div>
        </div>
        {note.isPinned && (
          <Pin className="w-5 h-5 text-teal-400 rotate-45 flex-shrink-0" />
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span
          className={`text-xs px-2 py-0.5 rounded font-medium ${priorityStyles[note.priority]}`}
        >
          {note.priority}
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded font-medium ${statusStyles[note.status]}`}
        >
          {note.status}
        </span>
        {note.categories.map((cat) => (
          <span
            key={cat}
            className={`text-xs px-2 py-0.5 rounded ${categoryStyles[cat]}`}
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-700 mb-3 leading-relaxed">{note.content}</p>

      {/* Metadata */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
        {note.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {note.location}
          </span>
        )}
        {note.equipmentId && (
          <span className="flex items-center gap-1">
            <Wrench className="w-3.5 h-3.5" />
            {note.equipmentId}
          </span>
        )}
        {note.dueDate && (
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Due: {note.dueDate}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span className="flex items-center gap-1 group-hover:text-teal-600 transition-colors">
            <MessageCircle className="w-4 h-4" />
            {note.comments.length}
          </span>
          {note.acknowledged > 0 && (
            <span className="flex items-center gap-1 text-teal-600">
              <CheckCircle className="w-4 h-4" />
              {note.acknowledged} acknowledged
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            note.isAcknowledged
              ? "text-teal-600 bg-teal-50"
              : "text-gray-500 border border-gray-200 hover:border-teal-300 hover:text-teal-600 hover:bg-teal-50"
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {note.isAcknowledged ? "Acknowledged" : "Acknowledge"}
        </button>
      </div>
    </div>
  );
}
