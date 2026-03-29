import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, borderRadius, typography } from "../constants";

export const StreakCard = ({ streak }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🔥</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.value}>{streak}</Text>
        <Text style={styles.label}>day streak</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.streak + "20",
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  value: {
    ...typography.displayLG,
    marginRight: spacing.xs,
  },
  label: {
    ...typography.bodyMD,
    color: colors.onSurfaceVariant,
  },
});