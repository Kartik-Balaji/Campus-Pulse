import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "./Icon";
import { colors, spacing, borderRadius } from "../constants";

export const StatusCard = ({ stateInfo, compact = false }) => {
  const getStatusIcon = () => {
    if (stateInfo.label === "Active") return "check";
    if (stateInfo.label === "Dropping Off") return "trending-down";
    return "warning";
  };

  if (compact) {
    return (
      <View style={[styles.compactContainer, { backgroundColor: stateInfo.bgColor }]}>
        <Icon name={getStatusIcon()} size={14} color={stateInfo.color} />
        <Text style={[styles.compactLabel, { color: stateInfo.color }]}>{stateInfo.label}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: stateInfo.bgColor }]}>
      <View style={styles.header}>
        <Icon name={getStatusIcon()} size={18} color={stateInfo.color} />
        <Text style={[styles.label, { color: stateInfo.color }]}>{stateInfo.label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    fontSize: 16,
    marginRight: spacing.sm,
    fontWeight: "600",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  compactContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  compactIcon: {
    fontSize: 12,
    marginRight: spacing.xs,
    fontWeight: "600",
  },
  compactLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
});