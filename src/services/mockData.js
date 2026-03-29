import { USER_STATES, STATE_CONFIG } from "../constants/states";

export const MOCK_USERS = [
  { id: "1", name: "Rahul", tag: "Frequent collaborator" },
  { id: "2", name: "Arjun", tag: "Study partner" },
  { id: "3", name: "Priya", tag: "Classmate" },
  { id: "4", name: "Sneha", tag: "Lab partner" },
  { id: "5", name: "Vikram", tag: "Research buddy" },
];

export const MOCK_ACTIVITIES = [
  { type: "study", count: 5, label: "Study sessions" },
  { type: "class", count: 4, label: "Classes attended" },
  { type: "group", count: 3, label: "Group activities" },
];

export const WEEKLY_ACTIVITY_DATA = [
  { day: "Mon", value: 85 },
  { day: "Tue", value: 90 },
  { day: "Wed", value: 75 },
  { day: "Thu", value: 80 },
  { day: "Fri", value: 95 },
  { day: "Sat", value: 40 },
  { day: "Sun", value: 25 },
];

export const MOCK_ZONES = [
  { id: "library", name: "Library", intensity: 0.9 },
  { id: "hostel", name: "Hostel", intensity: 0.6 },
  { id: "cafeteria", name: "Cafeteria", intensity: 0.7 },
  { id: "lab", name: "Computer Lab", intensity: 0.4 },
  { id: "courtyard", name: "Central Court", intensity: 0.3 },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    type: "self_nudge",
    title: "Check-in",
    message: "You’ve been less active lately. Try logging some activities today.",
    timestamp: Date.now() - 3600000,
    read: false,
  },
  {
    id: "2",
    type: "peer_nudge",
    title: "Circle Alert",
    message: "Someone in your trusted circle might need a check-in.",
    timestamp: Date.now() - 7200000,
    read: false,
  },
];

export const getInitialState = () => ({
  currentState: USER_STATES.ACTIVE,
  streak: 12,
  activities: [],
  circle: MOCK_USERS.slice(0, 3),
  notifications: [],
  weeklyData: WEEKLY_ACTIVITY_DATA,
});