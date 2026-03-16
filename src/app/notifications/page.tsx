"use client";

import { useState } from "react";
import {
  Bell,
  CheckCheck,
  AlertTriangle,
  MessageCircle,
  CheckCircle,
  AtSign,
  ArrowRightLeft,
  CircleCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { notifications as initialNotifications, type NotificationType } from "@/lib/data";

const typeIcons: Record<NotificationType, React.ElementType> = {
  critical_alert: AlertTriangle,
  comment: MessageCircle,
  acknowledgment: CheckCircle,
  mention: AtSign,
  shift_change: ArrowRightLeft,
  resolution: CircleCheck,
};

const typeColors: Record<NotificationType, string> = {
  critical_alert: "bg-red-100 text-red-600",
  comment: "bg-blue-100 text-blue-600",
  acknowledgment: "bg-teal-100 text-teal-600",
  mention: "bg-purple-100 text-purple-600",
  shift_change: "bg-orange-100 text-orange-600",
  resolution: "bg-green-100 text-green-600",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // Group notifications
  const unreadNotifications = notifications.filter((n) => !n.isRead);
  const readNotifications = notifications.filter((n) => n.isRead);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6 animate-fade-in-up">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Notifications
            </h1>
            <p className="text-gray-500 text-sm">
              Stay updated with team activity
              {unreadCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5">
                  {unreadCount}
                </span>
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <CheckCheck className="w-4 h-4" />
              Mark All Read
            </button>
          )}
        </div>

        {/* Unread Section */}
        {unreadNotifications.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
              New
            </h3>
            <div className="space-y-2 stagger-children">
              {unreadNotifications.map((notification) => {
                const Icon = typeIcons[notification.type];
                return (
                  <div
                    key={notification.id}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border border-teal-200 bg-teal-50/30 hover:shadow-md transition-all"
                  >
                    {/* Type Icon */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${typeColors[notification.type]}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        {notification.actor && (
                          <div
                            className={`w-6 h-6 ${notification.actor.avatarColor} rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0`}
                          >
                            {notification.actor.initials}
                          </div>
                        )}
                        <p className="text-sm font-medium text-gray-900">
                          {notification.actor
                            ? `${notification.actor.name} `
                            : ""}
                          <span className="font-normal text-gray-600">
                            {notification.message.toLowerCase()}
                          </span>
                        </p>
                      </div>
                      {notification.description && (
                        <p className="text-xs text-gray-500 mt-1 truncate">
                          {notification.description}
                        </p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">
                        {notification.createdAt}
                      </p>
                    </div>

                    {/* Mark Read */}
                    <button
                      onClick={() => markRead(notification.id)}
                      className="text-xs text-teal-600 hover:text-teal-700 font-medium whitespace-nowrap px-3 py-1.5 rounded-lg hover:bg-teal-50 transition-colors"
                    >
                      Mark Read
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Read Section */}
        {readNotifications.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
              Earlier
            </h3>
            <div className="space-y-2">
              {readNotifications.map((notification) => {
                const Icon = typeIcons[notification.type];
                return (
                  <div
                    key={notification.id}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-sm transition-all"
                  >
                    {/* Type Icon */}
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-100 text-gray-400">
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        {notification.actor && (
                          <div
                            className={`w-6 h-6 ${notification.actor.avatarColor} rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0 opacity-60`}
                          >
                            {notification.actor.initials}
                          </div>
                        )}
                        <p className="text-sm text-gray-500">
                          {notification.actor
                            ? `${notification.actor.name} `
                            : ""}
                          {notification.message.toLowerCase()}
                        </p>
                      </div>
                      {notification.description && (
                        <p className="text-xs text-gray-400 mt-1 truncate">
                          {notification.description}
                        </p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">
                        {notification.createdAt}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {notifications.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-lg">No notifications</p>
            <p className="text-gray-400 text-sm mt-1">
              You&apos;re all caught up!
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
