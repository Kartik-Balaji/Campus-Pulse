import React, { useState, useRef } from "react";
import { TouchableOpacity, Text, StyleSheet, Animated, View } from "react-native";
import Icon from "./Icon";
import { colors, spacing, borderRadius } from "../constants";

export const ActivityButton = ({ type, onPress }) => {
  const [pressed, setPressed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1));
  const rippleAnim = useRef(new Animated.Value(0));

  const config = {
    study: { label: "Study", icon: "menu_book", color: colors.primary },
    class: { label: "Class", icon: "school", color: colors.tertiary },
    group: { label: "Group", icon: "groups", color: colors.secondary },
  };

  const { label, icon, color } = config[type] || config.study;

  const handlePressIn = () => {
    setPressed(true);
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.timing(rippleAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    setPressed(false);
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(rippleAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
    >
      <Animated.View
        style={[
          styles.container,
          { 
            backgroundColor: color,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.ripple,
            {
              backgroundColor: "rgba(255,255,255,0.3)",
              transform: [{ scale: rippleAnim }],
              opacity: rippleAnim,
            },
          ]}
        />
        <Icon name={icon} size={32} color="#FFFFFF" />
        <Text style={styles.label}>{label}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.lg,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: spacing.sm,
    overflow: "hidden",
  },
  ripple: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -50,
    left: -50,
  },
  icon: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});