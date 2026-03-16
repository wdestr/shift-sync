"use client";

import { useState } from "react";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Search,
  SlidersHorizontal,
  Plus,
  AlertTriangle,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import NoteCard from "@/components/NoteCard";
import NoteDetailPanel from "@/components/NoteDetailPanel";
import CreateNoteModal from "@/components/CreateNoteModal";
import {
  currentUser,
  shiftNotes,
  shiftSchedule,
  teamMembers,
  type ShiftNote,
} from "@/lib/data";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function getShiftProgress() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const currentMinutes = hour * 60 + minute;

  // Day shift: 6:00 AM (360) to 2:00 PM (840)
  const shiftStart = 360;
  const shiftEnd = 840;
  const shiftDuration = shiftEnd - shiftStart;

  if (currentMinutes < shiftStart) return 0;
  if (currentMinutes > shiftEnd) return 100;
  return Math.round(((currentMinutes - shiftStart) / shiftDuration) * 100);
}

const statusColors: Record<string, string> = {
  online: "bg-green-500",
  busy: "bg-orange-400",
  away: "bg-gray-400",
};

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState<ShiftNote | null>(null);

  const shiftProgress = getShiftProgress();

  const criticalNotes = shiftNotes.filter(
    (n) => n.priority === "Critical" && !n.isAcknowledged
  );
  const pinnedNotes = shiftNotes.filter(
    (n) => n.isPinned && n.priority !== "Critical"
  );
  const recentNotes = shiftNotes.filter((n) => !n.isPinned);
  const pendingAcknowledgments = shiftNotes.filter(
    (n) => !n.isAcknowledged
  ).length;
  const actionItems = shiftNotes.filter(
    (n) => n.status === "Open" || n.status === "In Progress"
  ).length;

  const onDutyMembers = teamMembers.filter(
    (m) => m.shift === currentUser.shift
  );

  const filteredCritical = criticalNotes.filter((n) =>
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredPinned = pinnedNotes.filter((n) =>
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredRecent = recentNotes.filter((n) =>
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Greeting Banner with Shift Progress */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-400 rounded-2xl p-8 mb-6 text-white animate-fade-in-up">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getGreeting()}, {currentUser.name}!
              </h1>
              <div className="flex items-center gap-2 text-teal-100 mb-4">
                <Clock className="w-4 h-4" />
                <span>
                  {currentUser.shift} Shift - {currentUser.shiftTime}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-full font-medium hover:bg-white/30 transition-all border border-white/30"
            >
              <Plus className="w-4 h-4" />
              New Note
            </button>
          </div>

          {/* Shift Progress Bar */}
          <div>
            <div className="flex items-center justify-between text-sm text-teal-100 mb-2">
              <span>Shift Progress</span>
              <span>{shiftProgress}%</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-1000"
                style={{ width: `${shiftProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stat Cards + Team On Duty */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8 stagger-children">
          <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-600 text-sm font-medium">
                Pending Acknowledgments
              </span>
              <CheckCircle className="w-5 h-5 text-teal-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {pendingAcknowledgments}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Notes requiring your review
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-600 text-sm font-medium">
                Action Items
              </span>
              <AlertCircle className="w-5 h-5 text-orange-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {actionItems}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Tasks requiring attention
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-600 text-sm font-medium">
                Notes This Shift
              </span>
              <FileText className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {shiftNotes.length}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Across all team members
            </p>
          </div>

          {/* Team On Duty */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-600 text-sm font-medium">
                Team On Duty
              </span>
              <Users className="w-5 h-5 text-teal-500" />
            </div>
            <div className="flex -space-x-2 mb-2">
              {onDutyMembers.map((member) => (
                <div
                  key={member.name}
                  className={`w-9 h-9 ${member.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white relative`}
                  title={member.name}
                >
                  {member.initials}
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${statusColors[member.status]} rounded-full border-2 border-white`}
                  />
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500">
              {onDutyMembers.length} members active
            </p>
          </div>
        </div>

        {/* Shift Timeline */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-8">
          <h3 className="text-sm font-bold text-gray-900 mb-3">
            Shift Schedule
          </h3>
          <div className="flex gap-3">
            {shiftSchedule.map((s) => (
              <div
                key={s.shift}
                className={`flex-1 rounded-xl p-3 ${
                  s.shift === currentUser.shift
                    ? "bg-teal-50 border-2 border-teal-300"
                    : "bg-gray-50 border border-gray-200"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={`w-3 h-3 rounded-full ${s.color}`}
                  />
                  <span
                    className={`text-sm font-semibold ${
                      s.shift === currentUser.shift
                        ? "text-teal-700"
                        : "text-gray-700"
                    }`}
                  >
                    {s.shift}
                  </span>
                  {s.shift === currentUser.shift && (
                    <span className="text-xs bg-teal-500 text-white px-1.5 py-0.5 rounded">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 ml-5">{s.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shift Activity Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Shift Activity
            </h2>
            <p className="text-gray-500 text-sm">
              Today&apos;s shift notes and updates
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Critical Alerts */}
        {filteredCritical.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 bg-red-50 rounded-lg px-4 py-3 mb-4">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="text-red-600 font-medium text-sm">
                Critical Alerts Requiring Immediate Attention
              </span>
            </div>
            <div className="space-y-4 stagger-children">
              {filteredCritical.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onClick={() => setSelectedNote(note)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Pinned Notes */}
        {filteredPinned.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Pinned Notes
            </h3>
            <div className="space-y-4 stagger-children">
              {filteredPinned.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onClick={() => setSelectedNote(note)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Recent Activity */}
        {filteredRecent.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4 stagger-children">
              {filteredRecent.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onClick={() => setSelectedNote(note)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <CreateNoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {selectedNote && (
        <NoteDetailPanel
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
        />
      )}
    </div>
  );
}
