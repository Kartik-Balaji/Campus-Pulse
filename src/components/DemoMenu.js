import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import Icon from "./Icon";
import { colors, spacing } from "../constants";
import { USER_STATES } from "../constants/states";

export const DemoMenu = ({ visible, onClose, currentState, onSelectState }) => {
  const states = [
    { key: USER_STATES.ACTIVE, label: "Active", desc: "You're on track" },
    { key: USER_STATES.DROPPING, label: "Dropping Off", desc: "Activity decreasing" },
    { key: USER_STATES.DISENGAGED, label: "Disengaged", desc: "You've been less active" },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Demo State Control</Text>
          <Text style={styles.subtitle}>Simulate different engagement states</Text>
          
          {states.map((state) => (
            <TouchableOpacity
              key={state.key}
              style={[
                styles.option,
                currentState === state.key && styles.optionSelected,
              ]}
              onPress={() => {
                onSelectState(state.key);
                onClose();
              }}
              activeOpacity={0.8}
            >
              <View>
                <Text style={[
                  styles.optionLabel,
                  currentState === state.key && styles.optionLabelSelected,
                ]}>
                  {state.label}
                </Text>
                <Text style={styles.optionDesc}>{state.desc}</Text>
              </View>
              {currentState === state.key && (
                <View style={styles.checkmark}>
                  <Icon name="check" size={18} color={colors.primary} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  container: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    width: "100%",
    maxWidth: 340,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.md,
    borderRadius: 10,
    marginBottom: spacing.sm,
    backgroundColor: colors.surfaceElevated,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  optionSelected: {
    backgroundColor: colors.primaryContainer,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.onSurface,
    marginBottom: 2,
  },
  optionLabelSelected: {
    color: colors.primary,
  },
  optionDesc: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
});