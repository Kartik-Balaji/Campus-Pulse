import { colors } from "./colors";

export const USER_STATES = {
  ACTIVE: "active",
  DROPPING: "dropping",
  DISENGAGED: "disengaged",
};

export const STATE_CONFIG = {
  [USER_STATES.ACTIVE]: {
    label: "Active",
    text: "You're on track",
    color: "#2E7D32",
    bgColor: "#E8F5E9",
    icon: "check",
  },
  [USER_STATES.DROPPING]: {
    label: "Dropping Off",
    text: "Activity decreasing",
    color: "#F57C00",
    bgColor: "#FFF3E0",
    icon: "trending-down",
  },
  [USER_STATES.DISENGAGED]: {
    label: "Disengaged",
    text: "You've been less active lately",
    color: "#C62828",
    bgColor: "#FFEBEE",
    icon: "warning",
  },
};

export const ACTIVITY_TYPES = {
  STUDY: "study",
  CLASS: "class",
  GROUP: "group",
};

export const ACTIVITY_CONFIG = {
  [ACTIVITY_TYPES.STUDY]: {
    label: "Study",
    icon: "menu_book",
    color: colors.primary,
  },
  [ACTIVITY_TYPES.CLASS]: {
    label: "Class",
    icon: "school",
    color: colors.tertiary,
  },
  [ACTIVITY_TYPES.GROUP]: {
    label: "Group",
    icon: "groups",
    color: colors.secondary,
  },
};