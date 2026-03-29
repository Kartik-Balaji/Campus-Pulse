import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing } from "../constants";

export const ZoneCard = ({ zone }) => {
  const getIntensityColor = (intensity) => {
    if (intensity >= 0.8) return colors.primary;
    if (intensity >= 0.5) return colors.primaryLight;
    if (intensity >= 0.3) return colors.secondaryContainer;
    return colors.surfaceElevated;
  };

  const getIntensityLabel = (intensity) => {
    if (intensity >= 0.8) return "High activity";
    if (intensity >= 0.5) return "Moderate";
    if (intensity >= 0.3) return "Low activity";
    return "Quiet";
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.name}>{zone.name}</Text>
        <Text style={styles.intensity}>{getIntensityLabel(zone.intensity)}</Text>
      </View>
      <View style={styles.barContainer}>
        <View
          style={[
            styles.bar,
            {
              width: `${zone.intensity * 100}%`,
              backgroundColor: getIntensityColor(zone.intensity),
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 10,
    marginBottom: spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.onSurface,
  },
  intensity: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  barContainer: {
    height: 6,
    backgroundColor: colors.surfaceElevated,
    borderRadius: 3,
    overflow: "hidden",
  },
  bar: {
    height: "100%",
    borderRadius: 3,
  },
});