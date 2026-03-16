export type ShiftType = "Day" | "Evening" | "Night" | "Weekend";
export type Priority = "Critical" | "High" | "Normal" | "Low";
export type Status = "Open" | "In Progress" | "Resolved";
export type Category =
  | "Safety"
  | "Maintenance"
  | "Equipment"
  | "Inventory"
  | "Customer";
export type Role = "Team Lead" | "Operator" | "Driver" | "Supervisor";

export interface Comment {
  id: string;
  author: {
    name: string;
    initials: string;
    avatarColor: string;
  };
  content: string;
  createdAt: string;
}

export interface ShiftNote {
  id: string;
  author: {
    name: string;
    initials: string;
    role: Role;
    shift: ShiftType;
    avatarColor: string;
  };
  createdAt: string;
  priority: Priority;
  status: Status;
  categories: Category[];
  content: string;
  location?: string;
  equipmentId?: string;
  dueDate?: string;
  comments: Comment[];
  acknowledged: number;
  isAcknowledged: boolean;
  isPinned: boolean;
  hasVoiceNote?: boolean;
}

export type NotificationType =
  | "critical_alert"
  | "comment"
  | "acknowledgment"
  | "mention"
  | "shift_change"
  | "resolution";

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  description?: string;
  createdAt: string;
  isRead: boolean;
  linkedNoteId?: string;
  actor?: {
    name: string;
    initials: string;
    avatarColor: string;
  };
}

export interface TeamMember {
  name: string;
  initials: string;
  role: Role;
  shift: ShiftType;
  avatarColor: string;
  status: "online" | "busy" | "away";
}

export const currentUser = {
  name: "Sarah Chen",
  initials: "SC",
  role: "Team Lead" as Role,
  shift: "Day" as ShiftType,
  shiftTime: "6:00 AM - 2:00 PM",
};

export const teamMembers: TeamMember[] = [
  {
    name: "Sarah Chen",
    initials: "SC",
    role: "Team Lead",
    shift: "Day",
    avatarColor: "bg-teal-500",
    status: "online",
  },
  {
    name: "James Park",
    initials: "JP",
    role: "Operator",
    shift: "Day",
    avatarColor: "bg-indigo-500",
    status: "online",
  },
  {
    name: "Aisha Patel",
    initials: "AP",
    role: "Supervisor",
    shift: "Day",
    avatarColor: "bg-pink-500",
    status: "busy",
  },
  {
    name: "Marcus Johnson",
    initials: "MJ",
    role: "Operator",
    shift: "Evening",
    avatarColor: "bg-blue-500",
    status: "away",
  },
  {
    name: "Lisa Rodriguez",
    initials: "LR",
    role: "Driver",
    shift: "Night",
    avatarColor: "bg-purple-500",
    status: "away",
  },
];

export const shiftNotes: ShiftNote[] = [
  {
    id: "1",
    author: {
      name: "Sarah Chen",
      initials: "SC",
      role: "Team Lead",
      shift: "Day",
      avatarColor: "bg-teal-500",
    },
    createdAt: "30 minutes ago",
    priority: "Critical",
    status: "Open",
    categories: ["Safety", "Maintenance"],
    content:
      "SAFETY ALERT: Wet floor in receiving area due to roof leak. Caution signs placed. Maintenance scheduled for tomorrow morning.",
    location: "Receiving Area",
    dueDate: "Feb 22, 2026 8:28 PM",
    comments: [
      {
        id: "c1",
        author: { name: "James Park", initials: "JP", avatarColor: "bg-indigo-500" },
        content: "I've placed additional caution signs near the loading dock entrance.",
        createdAt: "20 minutes ago",
      },
      {
        id: "c2",
        author: { name: "Aisha Patel", initials: "AP", avatarColor: "bg-pink-500" },
        content: "Maintenance team confirmed they'll arrive by 7 AM tomorrow. Temporary barrier installed.",
        createdAt: "15 minutes ago",
      },
      {
        id: "c3",
        author: { name: "Marcus Johnson", initials: "MJ", avatarColor: "bg-blue-500" },
        content: "Evening crew will keep monitoring the area. Will reroute foot traffic through Zone C if it worsens.",
        createdAt: "5 minutes ago",
      },
    ],
    acknowledged: 0,
    isAcknowledged: false,
    isPinned: true,
    hasVoiceNote: true,
  },
  {
    id: "2",
    author: {
      name: "Sarah Chen",
      initials: "SC",
      role: "Team Lead",
      shift: "Day",
      avatarColor: "bg-teal-500",
    },
    createdAt: "about 1 hour ago",
    priority: "High",
    status: "Open",
    categories: ["Equipment", "Maintenance"],
    content:
      "Forklift FL-205 experiencing intermittent engine issues. Needs maintenance check before next shift. Located in Zone B.",
    location: "Zone B",
    equipmentId: "FL-205",
    dueDate: "Feb 23, 2026 8:28 AM",
    comments: [
      {
        id: "c4",
        author: { name: "James Park", initials: "JP", avatarColor: "bg-indigo-500" },
        content: "Tagged FL-205 as out of service. Using FL-208 as backup.",
        createdAt: "45 minutes ago",
      },
      {
        id: "c5",
        author: { name: "Aisha Patel", initials: "AP", avatarColor: "bg-pink-500" },
        content: "Equipment vendor notified. ETA for inspection is tomorrow 9 AM.",
        createdAt: "30 minutes ago",
      },
    ],
    acknowledged: 1,
    isAcknowledged: false,
    isPinned: true,
    hasVoiceNote: false,
  },
  {
    id: "3",
    author: {
      name: "Marcus Johnson",
      initials: "MJ",
      role: "Operator",
      shift: "Evening",
      avatarColor: "bg-blue-500",
    },
    createdAt: "about 2 hours ago",
    priority: "Normal",
    status: "In Progress",
    categories: ["Inventory"],
    content:
      "Inventory count completed for SKU-12345. Found 15 units discrepancy. Manager has been notified.",
    location: "Zone A",
    comments: [
      {
        id: "c6",
        author: { name: "Sarah Chen", initials: "SC", avatarColor: "bg-teal-500" },
        content: "Thanks Marcus. I've opened a ticket with warehouse ops to investigate.",
        createdAt: "1 hour ago",
      },
    ],
    acknowledged: 2,
    isAcknowledged: true,
    isPinned: false,
    hasVoiceNote: true,
  },
  {
    id: "4",
    author: {
      name: "Lisa Rodriguez",
      initials: "LR",
      role: "Driver",
      shift: "Night",
      avatarColor: "bg-purple-500",
    },
    createdAt: "about 3 hours ago",
    priority: "Low",
    status: "Resolved",
    categories: ["Customer"],
    content:
      "Completed delivery route successfully. Minor delay due to traffic on Highway 101. All packages delivered on time.",
    comments: [],
    acknowledged: 1,
    isAcknowledged: true,
    isPinned: false,
    hasVoiceNote: false,
  },
];

export const notifications: Notification[] = [
  {
    id: "1",
    type: "critical_alert",
    message: "Critical safety alert posted",
    description: "Wet floor in receiving area due to roof leak",
    createdAt: "31 minutes ago",
    isRead: false,
    linkedNoteId: "1",
    actor: { name: "Sarah Chen", initials: "SC", avatarColor: "bg-teal-500" },
  },
  {
    id: "2",
    type: "comment",
    message: "Commented on your note",
    description: "\"Evening crew will keep monitoring the area...\"",
    createdAt: "5 minutes ago",
    isRead: false,
    linkedNoteId: "1",
    actor: { name: "Marcus Johnson", initials: "MJ", avatarColor: "bg-blue-500" },
  },
  {
    id: "3",
    type: "acknowledgment",
    message: "Acknowledged your note",
    description: "Forklift FL-205 engine issues",
    createdAt: "30 minutes ago",
    isRead: false,
    linkedNoteId: "2",
    actor: { name: "James Park", initials: "JP", avatarColor: "bg-indigo-500" },
  },
  {
    id: "4",
    type: "mention",
    message: "Mentioned you in a comment",
    description: "\"@Sarah Can you confirm the maintenance schedule?\"",
    createdAt: "about 1 hour ago",
    isRead: true,
    linkedNoteId: "2",
    actor: { name: "Aisha Patel", initials: "AP", avatarColor: "bg-pink-500" },
  },
  {
    id: "5",
    type: "shift_change",
    message: "Evening shift has started",
    description: "3 operators are now on duty",
    createdAt: "about 2 hours ago",
    isRead: true,
  },
  {
    id: "6",
    type: "resolution",
    message: "Note marked as resolved",
    description: "Delivery route completed successfully",
    createdAt: "about 3 hours ago",
    isRead: true,
    linkedNoteId: "4",
    actor: { name: "Lisa Rodriguez", initials: "LR", avatarColor: "bg-purple-500" },
  },
];

export const shiftSchedule = [
  { shift: "Night" as ShiftType, time: "10:00 PM - 6:00 AM", color: "bg-blue-700" },
  { shift: "Day" as ShiftType, time: "6:00 AM - 2:00 PM", color: "bg-teal-500" },
  { shift: "Evening" as ShiftType, time: "2:00 PM - 10:00 PM", color: "bg-orange-500" },
];

export const analyticsData = {
  totalNotes: 4,
  resolutionRate: 25,
  resolvedCount: 1,
  urgentItems: 2,
  actionItems: 2,
  avgResponseTime: "12 min",
  notesByShift: [
    { shift: "Day", count: 2 },
    { shift: "Evening", count: 1 },
    { shift: "Night", count: 1 },
    { shift: "Weekend", count: 0 },
  ],
  urgencyDistribution: [
    { name: "Critical", value: 25, color: "#EF4444" },
    { name: "High", value: 25, color: "#F59E0B" },
    { name: "Normal", value: 25, color: "#3B82F6" },
    { name: "Low", value: 25, color: "#6B7280" },
  ],
  topCategories: [
    { category: "Maintenance", count: 2 },
    { category: "Equipment", count: 1 },
    { category: "Inventory", count: 1 },
    { category: "Customer", count: 1 },
    { category: "Safety", count: 1 },
  ],
  weeklyTrend: [
    { day: "Mon", notes: 3 },
    { day: "Tue", notes: 5 },
    { day: "Wed", notes: 2 },
    { day: "Thu", notes: 7 },
    { day: "Fri", notes: 4 },
    { day: "Sat", notes: 1 },
    { day: "Sun", notes: 2 },
  ],
};
