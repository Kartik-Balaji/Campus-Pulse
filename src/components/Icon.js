import React from "react";
import { MaterialIcons } from "@expo/vector-icons";

const Icon = ({ name, size = 24, color = "#2a657e" }) => {
  const iconMap = {
    account_circle: "person",
    settings: "settings",
    menu_book: "menu-book",
    school: "school",
    groups: "groups",
    trending_up: "trending-up",
    chevron_right: "chevron-right",
    dashboard: "dashboard",
    add_circle: "add-circle",
    notifications: "notifications-none",
    info: "info",
    directions_run: "directions-run",
    group: "group",
    verified_user: "verified-user",
    shield_with_heart: "shield",
    security: "security",
    add: "add",
    person: "person",
    check: "check",
    warning: "warning",
    edit: "edit",
    lock: "lock",
    location_on: "location-on",
    map: "map",
    schedule: "schedule",
    star: "star",
    campaign: "campaign",
    send: "send",
  };

  const iconName = iconMap[name] || "circle";

  return (
    <MaterialIcons
      name={iconName}
      size={size}
      color={color}
    />
  );
};

export default Icon;