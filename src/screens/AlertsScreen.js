import React from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from "react-native";
import Icon from "../components/Icon";
import { useAppStateContext } from "../state/AppStateContext";
import { colors, spacing } from "../constants";

const AlertsScreen = () => {
  const { currentState } = useAppStateContext();

  const alertsData = [
    {
      type: "personal",
      icon: "directions_run",
      iconColor: colors.primary,
      label: "Personal Rhythm",
      time: "2 hours ago",
      borderColor: colors.primary,
      title: "You've been less active recently",
      description: "Your movement data shows a 15% dip compared to your usual baseline. A short 10-minute walk could help reset your focus.",
      actions: ["Log a Walk", "Dismiss"],
    },
    {
      type: "circle",
      icon: "group",
      iconColor: colors.tertiary,
      label: "Circle Insight",
      time: "5 hours ago",
      borderColor: colors.tertiary,
      title: "Someone in your circle might need a check-in",
      description: "Alex hasn't shared a pulse update in 3 days. A simple message can make a significant difference in feeling connected.",
      peer: { name: "Alex Thompson", lastActive: "Last active: Tuesday" },
      actions: ["Send Message"],
    },
  ];

  const weeklyData = [
    { height: 0.5, label: "Mon" },
    { height: 0.66, label: "Tue" },
    { height: 0.75, label: "Wed", isCurrent: true },
    { height: 0.5, label: "Thu" },
    { height: 0.6, label: "Fri" },
    { height: 0.4, label: "Sat" },
    { height: 0.33, label: "Sun" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <View style={styles.iconBox}>
                <Icon name="account_circle" size={22} color={colors.primary} />
              </View>
              <Text style={styles.appName}>Campus Pulse</Text>
            </View>
            <View style={styles.iconBox}>
              <Icon name="settings" size={20} color={colors.onSurfaceVariant} />
            </View>
          </View>
          <View style={styles.headerDivider} />
        </View>

        <View style={styles.editorialHeader}>
          <Text style={styles.title}>Alerts</Text>
          <Text style={styles.subtitle}>Quiet observations for your personal wellbeing.</Text>
        </View>

        <View style={styles.alertsList}>
          {alertsData.map((alert, index) => (
            <View key={index} style={[styles.alertCard, { borderLeftWidth: 4, borderLeftColor: alert.borderColor }]}>
              <View style={styles.alertHeader}>
                <View style={styles.alertLabelRow}>
                  <View style={[styles.alertIconBox, { backgroundColor: alert.iconColor + "20" }]}>
                    <Icon name={alert.icon} size={16} color={alert.iconColor} />
                  </View>
                  <Text style={[styles.alertLabel, { color: alert.iconColor }]}>{alert.label}</Text>
                </View>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
              <Text style={styles.alertTitle}>{alert.title}</Text>
              <Text style={styles.alertDescription}>{alert.description}</Text>

              {alert.peer && (
                <View style={styles.peerCard}>
                  <View style={styles.peerAvatar}>
                    <Icon name="person" size={18} color={colors.primary} />
                  </View>
                  <View style={styles.peerInfo}>
                    <Text style={styles.peerName}>{alert.peer.name}</Text>
                    <Text style={styles.peerLastActive}>{alert.peer.lastActive}</Text>
                  </View>
                </View>
              )}

              <View style={styles.alertActions}>
                {alert.actions.map((action, actionIndex) => (
                  <TouchableOpacity
                    key={actionIndex}
                    style={[
                      styles.actionBtn,
                      actionIndex === 0 ? styles.actionBtnPrimary : styles.actionBtnSecondary,
                    ]}
                    activeOpacity={0.8}
                  >
                    <Text style={[
                      styles.actionBtnText,
                      actionIndex === 0 ? styles.actionBtnTextPrimary : styles.actionBtnTextSecondary,
                    ]}>
                      {action}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          <View style={styles.systemCard}>
            <View style={styles.alertHeader}>
              <View style={styles.alertLabelRow}>
                <View style={[styles.alertIconBox, { backgroundColor: colors.onSurfaceVariant + "20" }]}>
                  <Icon name="info" size={16} color={colors.onSurfaceVariant} />
                </View>
                <Text style={styles.systemLabel}>Weekly Summary</Text>
              </View>
              <Text style={styles.alertTime}>Yesterday</Text>
            </View>
            <Text style={styles.systemTitle}>Your Weekly Pulse is ready</Text>
            <Text style={styles.systemDescription}>Review your trends from the past 7 days to see how your balance is evolving.</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.viewSummaryLink}>View Summary</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contextCard}>
          <Text style={styles.contextTitle}>Alert Context: Weekly Strain</Text>
          <View style={styles.chartContainer}>
            {weeklyData.map((day, index) => (
              <View key={index} style={styles.chartBarWrapper}>
                {day.isCurrent && <Text style={styles.currentLabel}>CURRENT</Text>}
                <View style={[styles.chartBar, { height: `${day.height * 100}%` }, day.isCurrent && styles.chartBarActive]} />
                <Text style={[styles.dayLabel, day.isCurrent && styles.dayLabelCurrent]}>{day.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl + 20,
  },
  header: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.xs,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceContainerLow,
    justifyContent: "center",
    alignItems: "center",
  },
  appName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.primary,
  },
  headerDivider: {
    height: 1,
    backgroundColor: colors.surfaceContainerLow,
    marginTop: spacing.md,
  },
  editorialHeader: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.onBackground,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
    color: colors.onSurfaceVariant,
    lineHeight: 22,
  },
  alertsList: {
    gap: spacing.md,
  },
  alertCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  alertHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.md,
  },
  alertLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  alertIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  alertLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  alertTime: {
    fontSize: 11,
    color: colors.outline,
    textTransform: "uppercase",
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  alertDescription: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  alertActions: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.md,
  },
  actionBtn: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: 4,
  },
  actionBtnPrimary: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  actionBtnSecondary: {
    backgroundColor: colors.surfaceContainerLow,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: "500",
  },
  actionBtnTextPrimary: {
    color: "#f0f9ff",
  },
  actionBtnTextSecondary: {
    color: colors.primary,
  },
  peerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.sm,
    borderRadius: 4,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  peerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerHigh,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.sm,
  },
  peerInfo: {},
  peerName: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.onSurface,
  },
  peerLastActive: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
    fontStyle: "italic",
  },
  systemCard: {
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.lg,
    opacity: 0.9,
  },
  systemLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: colors.onSurfaceVariant,
  },
  systemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  systemDescription: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.sm,
  },
  viewSummaryLink: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    textDecorationLine: "underline",
  },
  contextCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    marginTop: spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  contextTitle: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.lg,
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 100,
    gap: spacing.xs,
  },
  chartBarWrapper: {
    flex: 1,
    alignItems: "center",
  },
  chartBar: {
    width: "100%",
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: 2,
  },
  chartBarActive: {
    backgroundColor: colors.primary,
  },
  currentLabel: {
    fontSize: 9,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  dayLabel: {
    fontSize: 10,
    color: colors.outline,
    textTransform: "uppercase",
    marginTop: spacing.xs,
    letterSpacing: 0.5,
  },
  dayLabelCurrent: {
    color: colors.primary,
    fontWeight: "600",
  },
});

export default AlertsScreen;