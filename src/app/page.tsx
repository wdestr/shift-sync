import type { Metadata } from "next";
import {
  Mic,
  Globe,
  Shield,
  Clock,
  Users,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  Volume2,
  Pin,
} from "lucide-react";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "ShiftSync - Never Miss a Shift Handover Again",
  description:
    "ShiftSync keeps your team in sync across every shift change. Voice notes, real-time translations, and smart handovers — all in one platform.",
  openGraph: {
    title: "ShiftSync - Never Miss a Shift Handover Again",
    description:
      "Voice notes, real-time translations, and smart handovers — all in one platform.",
    url: "https://shiftsync.app",
    siteName: "ShiftSync",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ShiftSync - Shift Handover Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShiftSync - Never Miss a Shift Handover Again",
    description:
      "Voice notes, real-time translations, and smart handovers — all in one platform.",
    images: ["/og-image.png"],
  },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-600 to-teal-500 text-white">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-10 animate-fade-in-up">
            <div className="w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <span className="text-3xl font-bold tracking-tight">ShiftSync</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in-up">
            Never Miss a Shift
            <br />
            Handover Again
          </h1>

          <p className="text-lg sm:text-xl text-teal-100 max-w-2xl mx-auto mb-10 animate-fade-in-up">
            Voice notes, real-time translations, and smart handovers.
            <br className="hidden sm:block" />
            Keep your entire team in sync across every shift change.
          </p>

          {/* Email Signup Form */}
          <div className="animate-fade-in-up">
            <WaitlistForm />
          </div>

          <p className="mt-4 text-sm text-teal-200/70">
            Join the waitlist. No spam, ever.
          </p>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="relative -mt-16 mb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            {/* Browser chrome */}
            <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-white rounded-lg px-4 py-1 text-xs text-gray-400 border border-gray-200 w-64 text-center">
                  app.shiftsync.com/dashboard
                </div>
              </div>
            </div>

            {/* Mockup dashboard content */}
            <div className="p-4 sm:p-6 bg-gray-50">
              {/* Mock nav */}
              <div className="bg-white rounded-xl border border-gray-200 px-4 py-3 flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-teal-500 rounded-full flex items-center justify-center">
                    <Mic className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    ShiftSync
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1">
                  <span className="text-xs bg-teal-500 text-white px-3 py-1.5 rounded-full font-medium">
                    Dashboard
                  </span>
                  <span className="text-xs text-gray-500 px-3 py-1.5">
                    Feed
                  </span>
                  <span className="text-xs text-gray-500 px-3 py-1.5">
                    Analytics
                  </span>
                </div>
                <div className="w-7 h-7 bg-teal-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                  SC
                </div>
              </div>

              {/* Mock hero banner */}
              <div className="bg-gradient-to-r from-teal-600 to-teal-400 rounded-xl p-5 mb-4 text-white">
                <p className="text-lg font-bold">Good Morning, Sarah Chen!</p>
                <div className="flex items-center gap-1.5 text-teal-100 text-xs mt-1">
                  <Clock className="w-3 h-3" />
                  <span>Day Shift - 6:00 AM - 2:00 PM</span>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-teal-100 mb-1">
                    <span>Shift Progress</span>
                    <span>65%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/20 rounded-full">
                    <div className="h-full bg-white rounded-full w-[65%]" />
                  </div>
                </div>
              </div>

              {/* Mock stat cards */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white rounded-xl border border-gray-200 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-500">Pending</span>
                    <CheckCircle className="w-3.5 h-3.5 text-teal-500" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">2</span>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-500">Actions</span>
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">3</span>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-500">Team</span>
                    <Users className="w-3.5 h-3.5 text-teal-500" />
                  </div>
                  <div className="flex -space-x-1.5 mt-1">
                    <div className="w-5 h-5 bg-teal-500 rounded-full border border-white text-[8px] text-white flex items-center justify-center font-bold">
                      SC
                    </div>
                    <div className="w-5 h-5 bg-blue-500 rounded-full border border-white text-[8px] text-white flex items-center justify-center font-bold">
                      JP
                    </div>
                    <div className="w-5 h-5 bg-pink-500 rounded-full border border-white text-[8px] text-white flex items-center justify-center font-bold">
                      AP
                    </div>
                  </div>
                </div>
              </div>

              {/* Mock note card */}
              <div className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-red-500 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 bg-teal-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                    SC
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-900">
                      Sarah Chen
                    </span>
                    <span className="text-[10px] text-gray-400 ml-1.5">
                      Team Lead
                    </span>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <span className="flex items-center gap-0.5 text-[10px] text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded">
                      <Volume2 className="w-2.5 h-2.5" />
                      Voice
                    </span>
                    <Pin className="w-3 h-3 text-teal-400 rotate-45" />
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500 text-white">
                    Critical
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500 text-white">
                    Open
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-600 text-white">
                    Safety
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  SAFETY ALERT: Wet floor in receiving area due to roof leak.
                  Caution signs placed. Maintenance scheduled for tomorrow
                  morning.
                </p>
                <div className="flex items-center gap-3 mt-3 pt-2 border-t border-gray-100">
                  <span className="flex items-center gap-1 text-[10px] text-gray-400">
                    <MessageCircle className="w-3 h-3" />3
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-teal-600">
                    <CheckCircle className="w-3 h-3" />2 acknowledged
                  </span>
                </div>
              </div>
            </div>

            {/* Coming Soon Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent flex items-end justify-center pb-12 pointer-events-none">
              <div className="pointer-events-auto bg-white rounded-2xl shadow-lg border border-gray-200 px-8 py-5 text-center">
                <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
                  <Clock className="w-4 h-4" />
                  Coming Soon
                </div>
                <p className="text-gray-500 text-sm max-w-xs">
                  Full platform access launching soon.
                  <br />
                  Join the waitlist to be first in line.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">
            Built for teams that never stop
          </h2>
          <p className="text-gray-500 text-center mb-14 max-w-xl mx-auto">
            Everything your team needs to hand off work clearly, quickly, and
            without anything falling through the cracks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-5">
                <Mic className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Voice-First Notes
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Record handover notes by voice. Auto-transcribed and searchable
                so nothing gets lost between shifts.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-5">
                <Globe className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Instant Translations
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Multilingual teams stay aligned with real-time translation of
                every note and update.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-5">
                <Shield className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Accountability Built In
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Acknowledgment tracking and priority flags ensure critical
                information is seen and acted on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-teal-50 py-14 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-teal-700">24/7</div>
            <div className="text-sm text-gray-500 mt-1">Shift Coverage</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-teal-700">12+</div>
            <div className="text-sm text-gray-500 mt-1">
              Languages Supported
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-teal-700">0</div>
            <div className="text-sm text-gray-500 mt-1">Missed Handovers</div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Ready to transform your shift handovers?
          </h2>
          <p className="text-gray-500 mb-8">
            Be the first to know when ShiftSync launches. Early access members
            get priority onboarding.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} ShiftSync. All rights reserved.
      </footer>
    </div>
  );
}
