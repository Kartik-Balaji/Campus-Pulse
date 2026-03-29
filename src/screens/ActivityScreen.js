import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Animated } from "react-native";
import Icon from "../components/Icon";
import { useAppStateContext } from "../state/AppStateContext";
import { colors, spacing } from "../constants";

const ActivityScreen = () => {
  const { addActivity, streak, focusLevel, setFocusLevel, selectedDuration, setSelectedDuration } = useAppStateContext();
  
  const [selectedType, setSelectedType] = useState("study");
  const [duration, setDuration] = useState(selectedDuration.toString());
  const [reflection, setReflection] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0));
  const scaleAnim = useRef(new Animated.Value(0.8));
  
  // useEffect(() => {
  //   fadeAnim.current = new Animated.Value(0);
  //   scaleAnim.current = new Animated.Value(0.8);
  // }, []);

  const activityTypes = [
    { id: "study", icon: "menu_book", label: "Study" },
    { id: "class", icon: "school", label: "Class" },
    { id: "group", icon: "groups", label: "Group" },
  ];

  const handleConfirm = () => {
    if (!selectedType || !duration) return;
    
    const durationValue = parseInt(duration, 10) || selectedDuration;
    setSelectedDuration(durationValue);
    addActivity(selectedType);
    setShowConfirmation(true);

    Animated.parallel([
      Animated.timing(fadeAnim.current, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim.current, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setShowConfirmation(false);
      setDuration("");
      setReflection("");
    }, 2000);
  };

  const handleDiscard = () => {
    setDuration("");
    setReflection("");
  };

  const handleDurationChange = (text) => {
    setDuration(text);
    const numValue = parseInt(text, 10);
    if (numValue > 0) {
      setSelectedDuration(numValue);
    }
  };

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

        <View style={styles.editorialHeader}>
          <Text style={styles.title}>Log Activity</Text>
          <Text style={styles.subtitle}>
            A mindful record of your day helps track your mental energy and academic progress.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Choose Activity</Text>
          <View style={styles.segmentedControl}>
            {activityTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.segmentButton,
                  selectedType === type.id && styles.segmentButtonActive,
                ]}
                onPress={() => setSelectedType(type.id)}
              >
                <Icon 
                  name={type.icon} 
                  size={16} 
                  color={selectedType === type.id ? colors.primary : colors.onSurfaceVariant} 
                />
                <Text style={[
                  styles.segmentLabel,
                  selectedType === type.id && styles.segmentLabelActive,
                ]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.formSection}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Duration (Minutes)</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                placeholder="45"
                value={duration}
                onChangeText={handleDurationChange}
                keyboardType="number"
                placeholderTextColor={colors.onSurfaceVariant}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Focus Level</Text>
            <View style={styles.focusGrid}>
              {[1, 2, 3, 4, 5].map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.focusButton,
                    focusLevel >= level && styles.focusButtonActive,
                    focusLevel === level && styles.focusButtonSelected,
                  ]}
                  onPress={() => setFocusLevel(level)}
                >
                  <Text style={[
                    styles.focusText,
                    focusLevel >= level && styles.focusTextActive,
                    focusLevel === level && styles.focusTextSelected,
                  ]}>
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Reflection</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textArea}
                placeholder="How did this activity impact your mood?"
                value={reflection}
                onChangeText={setReflection}
                multiline
                numberOfLines={4}
                placeholderTextColor={colors.onSurfaceVariant}
              />
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity 
              style={styles.confirmBtn} 
              onPress={handleConfirm}
              activeOpacity={0.8}
            >
              <Text style={styles.confirmBtnText}>Confirm Log</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.discardBtn} 
              onPress={handleDiscard}
              activeOpacity={0.6}
            >
              <Text style={styles.discardBtnText}>Discard Entry</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.rhythmSection}>
          <View style={styles.rhythmCard}>
            <View style={styles.rhythmImage}>
              <Text style={styles.rhythmImageText}>📝</Text>
            </View>
            <View style={styles.rhythmContent}>
              <Text style={styles.rhythmTitle}>Weekly Rhythm</Text>
              <Text style={styles.rhythmText}>
                Based on your logs, you are 24% more focused during "Group" activities on Tuesday mornings.
              </Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: "72%" }]} />
              </View>
              <Text style={styles.streakText}>Active Streak: {streak} Days</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {showConfirmation && (
        <Animated.View 
          style={[styles.confirmation, { opacity: fadeAnim.current, transform: [{ scale: scaleAnim.current }] }]}
        >
          <View style={styles.confirmCircle}>
            <Icon name="check" size={40} color="#FFFFFF" />
          </View>
          <Text style={styles.confirmText}>Activity logged!</Text>
        </Animated.View>
      )}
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
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.surfaceContainerLow,
  },
  appName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.primary,
  },
  editorialHeader: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.onBackground,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
    maxWidth: 280,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  segmentedControl: {
    flexDirection: "row",
    backgroundColor: colors.surfaceContainerLow,
    padding: 4,
    borderRadius: 8,
  },
  segmentButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    paddingVertical: spacing.sm + 2,
    borderRadius: 6,
  },
  segmentButtonActive: {
    backgroundColor: colors.surface,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  segmentLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
  },
  segmentLabelActive: {
    color: colors.onSurface,
  },
  formSection: {
    gap: spacing.lg,
  },
  inputGroup: {
    gap: spacing.xs,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  inputWrapper: {
    backgroundColor: colors.surfaceContainerHigh,
    borderLeftWidth: 2,
    borderLeftColor: "transparent",
  },
  textInput: {
    backgroundColor: colors.surfaceContainerHigh,
    padding: spacing.md,
    fontSize: 14,
    color: colors.onSurface,
  },
  textArea: {
    backgroundColor: colors.surfaceContainerHigh,
    padding: spacing.md,
    fontSize: 14,
    color: colors.onSurface,
    minHeight: 100,
    textAlignVertical: "top",
  },
  focusGrid: {
    flexDirection: "row",
    gap: spacing.xs,
  },
  focusButton: {
    flex: 1,
    height: 48,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHigh,
    justifyContent: "center",
    alignItems: "center",
  },
  focusButtonActive: {
    backgroundColor: colors.surfaceContainerLow,
  },
  focusButtonSelected: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  focusText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.onSurfaceVariant,
  },
  focusTextActive: {
    color: colors.onSurfaceVariant,
  },
  focusTextSelected: {
    color: "#f0f9ff",
    fontWeight: "700",
  },
  actions: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  confirmBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md + 2,
    alignItems: "center",
    borderRadius: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#f0f9ff",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  discardBtn: {
    paddingVertical: spacing.md + 2,
    alignItems: "center",
    borderRadius: 4,
    backgroundColor: colors.surfaceContainerLow,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  discardBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  rhythmSection: {
    marginTop: spacing.xl,
  },
  rhythmCard: {
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.lg,
    flexDirection: "row",
    gap: spacing.md,
  },
  rhythmImage: {
    width: 80,
    height: 80,
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  rhythmImageText: {
    fontSize: 32,
  },
  rhythmContent: {
    flex: 1,
  },
  rhythmTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  rhythmText: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
    lineHeight: 18,
    marginBottom: spacing.sm,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.surfaceContainerHighest,
    borderRadius: 2,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  streakText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  confirmation: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.98)",
    justifyContent: "center",
    alignItems: "center",
  },
  confirmCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.lg,
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  confirmIcon: {
    fontSize: 40,
    color: "#ffffff",
  },
  confirmText: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.success,
  },
});

export default ActivityScreen;