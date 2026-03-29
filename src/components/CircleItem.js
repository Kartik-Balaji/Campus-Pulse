import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors, spacing, borderRadius, typography } from "../constants";

export const CircleItem = ({ user, onRemove }) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user.name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.tag}>{user.tag}</Text>
      </View>
      {onRemove && (
        <TouchableOpacity onPress={() => onRemove(user.id)} style={styles.removeBtn}>
          <Text style={styles.removeText}>×</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryContainer,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.primary,
  },
  info: {
    flex: 1,
  },
  name: {
    ...typography.titleMD,
    marginBottom: 2,
  },
  tag: {
    ...typography.labelMD,
    color: colors.onSurfaceVariant,
  },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.secondaryContainer,
    justifyContent: "center",
    alignItems: "center",
  },
  removeText: {
    fontSize: 20,
    color: colors.secondary,
    fontWeight: "500",
    lineHeight: 22,
  },
});