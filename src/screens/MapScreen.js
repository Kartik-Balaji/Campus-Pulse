import React from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from "react-native";
import Icon from "../components/Icon";
import { ZoneCard } from "../components";
import { colors, spacing } from "../constants";
import { MOCK_ZONES } from "../services/mockData";

const MapScreen = () => {
  const sortedZones = [...MOCK_ZONES].sort((a, b) => b.intensity - a.intensity);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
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
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>Engagement Map</Text>
          <Text style={styles.subtitle}>
            Campus activity zones — abstract, privacy-first
          </Text>
        </View>

        <View style={styles.privacyNote}>
          <View style={styles.privacyIconBox}>
            <Icon name="lock" size={18} color={colors.primary} />
          </View>
          <View style={styles.privacyContent}>
            <Text style={styles.privacyTitle}>Privacy-first</Text>
            <Text style={styles.privacyText}>
              No GPS tracking. Activity is based on logged engagement, not location.
            </Text>
          </View>
        </View>

        <View style={styles.zonesContainer}>
          <Text style={styles.sectionTitle}>Activity by Zone</Text>
          <Text style={styles.sectionSubtitle}>
            Zones with higher activity intensity suggest more engagement opportunities
          </Text>
          
          {sortedZones.map((zone) => (
            <ZoneCard key={zone.id} zone={zone} />
          ))}
        </View>

        <View style={styles.guideCard}>
          <View style={styles.guideHeader}>
            <Icon name="info" size={18} color={colors.primary} />
            <Text style={styles.guideTitle}>How to use this map</Text>
          </View>
          <Text style={styles.guideText}>
            This map shows abstract activity intensity across campus zones. 
            Higher intensity indicates areas where logged activities are concentrated.
            Use this as a guide for re-entering active spaces.
          </Text>
        </View>

        <View style={styles.legendCard}>
          <Text style={styles.legendTitle}>Legend</Text>
          <View style={styles.legendItems}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
              <Text style={styles.legendText}>High activity (80%+)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.primaryLight }]} />
              <Text style={styles.legendText}>Moderate activity (50-79%)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.secondaryContainer }]} />
              <Text style={styles.legendText}>Low activity (30-49%)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.surfaceElevated }]} />
              <Text style={styles.legendText}>Quiet (&lt;30%)</Text>
            </View>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  titleSection: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.onBackground,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  privacyNote: {
    flexDirection: "row",
    backgroundColor: colors.primaryContainer,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.lg,
    alignItems: "flex-start",
  },
  privacyIconBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.sm,
  },
  privacyContent: {
    flex: 1,
  },
  privacyTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 2,
  },
  privacyText: {
    fontSize: 12,
    color: colors.onPrimaryContainer,
    lineHeight: 18,
  },
  zonesContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.onBackground,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  guideCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 12,
    marginBottom: spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  guideHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  guideTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.onSurface,
  },
  guideText: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  legendCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  legendTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  legendItems: {
    gap: spacing.sm,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  legendText: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
});

export default MapScreen;