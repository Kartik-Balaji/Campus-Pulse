import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "./Icon";
import { colors, spacing, borderRadius, typography } from "../constants";

export const NotificationCard = ({ notification }) => {
  const isWarning = notification.type === "self_nudge";
  const bgColor = isWarning ? colors.warningLight : colors.errorLight;
  const textColor = isWarning ? colors.warning : colors.error;
  const iconName = isWarning ? "lightbulb" : "group";

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.header}>
        <Icon name={iconName} size={18} color={textColor} />
        <Text style={[styles.title, { color: textColor }]}>{notification.title}</Text>
      </View>
      <Text style={[styles.message, { color: colors.onBackground }]}>
        {notification.message}
      </Text>
      <Text style={styles.time}>
        {formatTime(notification.timestamp)}
      </Text>
    </View>
  );
};

const formatTime = (timestamp) => {
  const diff = Date.now() - timestamp;
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "Just now";
  if (hours === 1) return "1 hour ago";
  return `${hours} hours ago`;
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  icon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  title: {
    ...typography.labelLG,
    fontWeight: "600",
  },
  message: {
    ...typography.bodyMD,
    marginBottom: spacing.xs,
  },
  time: {
    ...typography.labelSM,
    color: colors.onSurfaceVariant,
  },
});