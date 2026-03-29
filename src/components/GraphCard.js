import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { colors, spacing, borderRadius, typography } from "../constants";

const screenWidth = Dimensions.get("window").width;

export const GraphCard = ({ data, title }) => {
  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const barWidth = (screenWidth - 80) / data.length - 8;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title || "Weekly Activity"}</Text>
      <View style={styles.graphContainer}>
        {data.map((item, index) => {
          const height = (item.value / maxValue) * 120;
          const isLow = item.value < 40;
          
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height,
                      width: barWidth,
                      backgroundColor: isLow ? colors.secondary : colors.primary,
                    },
                  ]}
                />
              </View>
              <Text style={styles.dayLabel}>{item.day}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.titleMD,
    marginBottom: spacing.md,
  },
  graphContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 160,
    paddingTop: spacing.md,
  },
  barContainer: {
    alignItems: "center",
    flex: 1,
  },
  barWrapper: {
    height: 120,
    justifyContent: "flex-end",
  },
  bar: {
    borderRadius: borderRadius.sm,
    minHeight: 8,
  },
  dayLabel: {
    ...typography.labelSM,
    marginTop: spacing.xs,
    color: colors.onSurfaceVariant,
  },
});