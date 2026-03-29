import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Icon from "../components/Icon";
import { DashboardScreen, ActivityScreen, CircleScreen, AlertsScreen, MapScreen } from "../screens";
import { colors } from "../constants";

const Tab = createBottomTabNavigator();

const TabIcon = ({ name, focused, color }) => {
  const iconMap = {
    dashboard: "dashboard",
    add_circle: "add-circle",
    group: "group",
    notifications: "notifications-none",
    map: "map",
  };

  return (
    <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
      <MaterialIcons
        name={iconMap[name] || "circle"}
        size={22}
        color={focused ? colors.primary : colors.onSurfaceVariant}
      />
    </View>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
        }}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon name="dashboard" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Activity"
          component={ActivityScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon name="add_circle" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Circle"
          component={CircleScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon name="group" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Alerts"
          component={AlertsScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon name="notifications" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Map"
          component={MapScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon name="map" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHigh,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  tabIconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapper: {
    width: 44,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  iconWrapperActive: {
    backgroundColor: colors.primaryContainer,
  },
  tabIcon: {
    fontSize: 20,
  },
  tabIconFocused: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: 10,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  tabLabelFocused: {
    color: colors.primary,
    fontWeight: "600",
  },
});

export default AppNavigator;