"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/Navbar";
import NoteCard from "@/components/NoteCard";
import NoteDetailPanel from "@/components/NoteDetailPanel";
import { shiftNotes, type ShiftNote, type ShiftType } from "@/lib/data";

const shiftTabs: { label: string; value: ShiftType | "All" }[] = [
  { label: "All Shifts", value: "All" },
  { label: "Day", value: "Day" },
  { label: "Evening", value: "Evening" },
  { label: "Night", value: "Night" },
];

const tabColors: Record<string, string> = {
  All: "bg-teal-500 text-white",
  Day: "bg-teal-500 text-white",
  Evening: "bg-orange-500 text-white",
  Night: "bg-blue-700 text-white",
};

export default function FeedPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<ShiftType | "All">("All");
  const [selectedNote, setSelectedNote] = useState<ShiftNote | null>(null);

  const filteredNotes = shiftNotes
    .filter((n) =>
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((n) => (activeTab === "All" ? true : n.author.shift === activeTab));

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 animate-fade-in-up">
          <h1 className="text-2xl font-bold text-gray-900">Activity Feed</h1>
          <p className="text-gray-500 text-sm">
            All team shift notes and updates
          </p>
        </div>

        {/* Shift Filter Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {shiftTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.value
                  ? tabColors[tab.value]
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab.label}
              {tab.value !== "All" && (
                <span className="ml-1.5 text-xs opacity-75">
                  ({shiftNotes.filter((n) => n.author.shift === tab.value).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search & Filter */}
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

        {/* Results count */}
        <p className="text-sm text-gray-400 mb-4">
          Showing {filteredNotes.length} note{filteredNotes.length !== 1 ? "s" : ""}
          {activeTab !== "All" && ` for ${activeTab} shift`}
        </p>

        {/* Notes Feed */}
        <div className="space-y-4 stagger-children">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onClick={() => setSelectedNote(note)}
            />
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <p className="text-gray-400 text-lg">No notes found</p>
            <p className="text-gray-400 text-sm mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </main>

      {selectedNote && (
        <NoteDetailPanel
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
        />
      )}
    </div>
  );
}
