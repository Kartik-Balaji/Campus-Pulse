import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import Icon from "../components/Icon";
import { StatusCard, DemoMenu } from "../components";
import { useAppStateContext } from "../state/AppStateContext";
import { colors, spacing } from "../constants";

const DashboardScreen = () => {
  const { currentState, streak, showDemoMenu, setSpecificState, toggleDemoMenu, circle } = useAppStateContext();

  const getEngagementText = () => {
    if (currentState === "active") return "Your engagement metrics show consistent stability over the last 14 days.";
    if (currentState === "dropping") return "Your engagement is decreasing. Consider logging more activities.";
    return "Your engagement has dropped significantly. A check-in might help.";
  };

  const engagementData = [40, 45, 42, 65, 70, 68, 75, 82, 80, 85, 90, 88, 92, 95];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.appTitleRow}>
              <View style={styles.iconBox}>
                <Icon name="account_circle" size={22} color={colors.primary} />
              </View>
              <Text style={styles.appName}>Campus Pulse</Text>
            </View>
          </View>
          <TouchableOpacity onPress={toggleDemoMenu} style={styles.settingsBtn} activeOpacity={0.7}>
            <Icon name="settings" size={20} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        </View>

        <View style={styles.welcomeSection}>
          <Text style={styles.sectionLabel}>Academic Overview</Text>
          <Text style={styles.greeting}>Hello, Jordan.</Text>
          <Text style={styles.overview}>{getEngagementText()}</Text>
        </View>

        <View style={styles.bentoGrid}>
          <View style={styles.mainStatusCard}>
            <View style={styles.statusHeader}>
              <View>
                <Text style={styles.cardLabel}>Current Status</Text>
                <View style={styles.statusRow}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusValue}>Active</Text>
                </View>
              </View>
              <View style={styles.streakInfo}>
                <Text style={styles.cardLabelRight}>Streak</Text>
                <Text style={styles.streakStatusText}>On track</Text>
              </View>
            </View>
            <View style={styles.chartContainer}>
              {engagementData.map((value, index) => (
                <View
                  key={index}
                  style={[
                    styles.chartBar,
                    { height: `${value}%` },
                    index < 3 ? styles.chartBarDim : styles.chartBarActive,
                  ]}
                />
              ))}
            </View>
            <View style={styles.chartLabels}>
              <Text style={styles.chartLabelText}>Sept 01</Text>
              <Text style={styles.chartLabelText}>Daily Engagement Intensity</Text>
              <Text style={styles.chartLabelText}>Today</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.insightCard} activeOpacity={0.8}>
            <View style={styles.insightIconBox}>
              <Icon name="trending_up" size={24} color={colors.primary} />
            </View>
            <Text style={styles.insightTitle}>Interaction is rising.</Text>
            <Text style={styles.insightText}>
              Your seminar participation increased by 14% this week. This correlates with your reported peak focus hours.
            </Text>
            <View style={styles.insightsBtn}>
              <Text style={styles.insightsBtnText}>View Insights</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.focusCard}>
            <Text style={styles.metricLabel}>Focus Duration</Text>
            <Text style={styles.metricValue}>4.2h</Text>
            <Text style={styles.metricSublabel}>Avg. deep work per day</Text>
          </View>

          <View style={styles.resourceCard}>
            <Text style={styles.metricLabel}>Resource Usage</Text>
            <Text style={styles.metricValue}>88%</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "88%" }]} />
            </View>
          </View>

          <TouchableOpacity style={styles.circleCard} activeOpacity={0.8}>
            <View style={styles.circleAvatar}>
              <Icon name="person" size={22} color={colors.primary} />
            </View>
            <View style={styles.circleInfo}>
              <Text style={styles.circleName}>Study Circle</Text>
              <Text style={styles.circleCount}>{circle.length} members active now</Text>
            </View>
            <Icon name="chevron_right" size={20} color={colors.outlineVariant} />
          </TouchableOpacity>
        </View>

        <View style={styles.milestonesSection}>
          <View style={styles.milestonesHeader}>
            <View>
              <Text style={styles.milestonesTitle}>Upcoming Milestones</Text>
              <Text style={styles.milestonesSubtitle}>Priority actions for this week.</Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.viewAllLink}>All events</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.milestoneCard} activeOpacity={0.8}>
            <View style={styles.milestoneNumber}>
              <Text style={styles.milestoneNumberText}>01</Text>
            </View>
            <View style={styles.milestoneContent}>
              <Text style={styles.milestoneTitle}>Psychology Research Draft</Text>
              <Text style={styles.milestoneMeta}>Due in 2 days • High Impact</Text>
            </View>
            <Icon name="chevron_right" size={20} color={colors.outlineVariant} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.milestoneCard} activeOpacity={0.8}>
            <View style={styles.milestoneNumber}>
              <Text style={styles.milestoneNumberText}>02</Text>
            </View>
            <View style={styles.milestoneContent}>
              <Text style={styles.milestoneTitle}>Weekly Peer Review</Text>
              <Text style={styles.milestoneMeta}>Scheduled for Friday • Collaborative</Text>
            </View>
            <Icon name="chevron_right" size={20} color={colors.outlineVariant} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <DemoMenu
        visible={showDemoMenu}
        onClose={toggleDemoMenu}
        currentState={currentState}
        onSelectState={setSpecificState}
      />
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  headerLeft: {
    flex: 1,
  },
  appTitleRow: {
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
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  welcomeSection: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  greeting: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.onBackground,
    marginBottom: spacing.xs,
  },
  overview: {
    fontSize: 15,
    color: colors.onSurfaceVariant,
    lineHeight: 22,
    maxWidth: 280,
  },
  bentoGrid: {
    gap: spacing.md,
  },
  mainStatusCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
    minHeight: 280,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.lg,
  },
  cardLabel: {
    fontSize: 12,
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    fontWeight: "600",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: spacing.xs,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  statusValue: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.onBackground,
  },
  streakInfo: {
    alignItems: "flex-end",
  },
  cardLabelRight: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  streakStatusText: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.onBackground,
    marginTop: 4,
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 100,
    gap: 4,
    marginTop: spacing.md,
  },
  chartBar: {
    flex: 1,
    borderRadius: 2,
  },
  chartBarDim: {
    backgroundColor: colors.surfaceContainerHigh,
  },
  chartBarActive: {
    backgroundColor: colors.primary,
  },
  chartLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerLow,
  },
  chartLabelText: {
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  insightCard: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 12,
    padding: spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  insightIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryContainer,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  insightTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.onBackground,
    marginBottom: spacing.sm,
  },
  insightText: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  insightsBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 4,
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  insightsBtnText: {
    color: "#f0f9ff",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  focusCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  resourceCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  circleCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  circleAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainerHigh,
    justifyContent: "center",
    alignItems: "center",
  },
  circleInfo: {},
  circleName: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.onBackground,
  },
  circleCount: {
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  metricLabel: {
    fontSize: 11,
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.primary,
  },
  metricSublabel: {
    fontSize: 11,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: 2,
    marginTop: spacing.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  milestonesSection: {
    marginTop: spacing.xl,
  },
  milestonesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: spacing.md,
  },
  milestonesTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.onBackground,
    marginBottom: 4,
  },
  milestonesSubtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
  },
  viewAllLink: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
    paddingBottom: 2,
  },
  milestoneCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  milestoneNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryContainer,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  milestoneNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
    opacity: 0.5,
  },
  milestoneContent: {
    flex: 1,
  },
  milestoneTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.onBackground,
    marginBottom: 2,
  },
  milestoneMeta: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  milestoneArrow: {
    fontSize: 24,
    color: colors.outlineVariant,
  },
});

export default DashboardScreen;