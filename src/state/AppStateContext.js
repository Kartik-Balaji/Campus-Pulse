import { useState, useCallback, useMemo, createContext, useContext } from "react";
import { USER_STATES } from "../constants/states";
import { MOCK_USERS, MOCK_NOTIFICATIONS } from "../services/mockData";
import { colors } from "../constants/colors";

const AppStateContext = createContext(null);

export const AppStateProvider = ({ children }) => {
  const [currentState, setCurrentState] = useState(USER_STATES.ACTIVE);
  const [streak, setStreak] = useState(5);
  const [activities, setActivities] = useState([]);
  const [circle, setCircle] = useState(MOCK_USERS.slice(0, 3));
  const [notifications, setNotifications] = useState([]);
  const [showDemoMenu, setShowDemoMenu] = useState(false);
  
  const [focusLevel, setFocusLevel] = useState(3);
  const [selectedDuration, setSelectedDuration] = useState(30);

  const addActivity = useCallback((type) => {
    const newActivity = {
      id: Date.now().toString(),
      type,
      timestamp: new Date().toISOString(),
      duration: selectedDuration,
      focusLevel,
    };
    setActivities((prev) => [newActivity, ...prev]);
    setStreak((prev) => prev + 1);
    return newActivity;
  }, [selectedDuration, focusLevel]);

  const cycleState = useCallback(() => {
    setCurrentState((prev) => {
      if (prev === USER_STATES.ACTIVE) return USER_STATES.DROPPING;
      if (prev === USER_STATES.DROPPING) return USER_STATES.DISENGAGED;
      return USER_STATES.ACTIVE;
    });
  }, []);

  const setSpecificState = useCallback((state) => {
    setCurrentState(state);
    if (state === USER_STATES.DISENGAGED) {
      setNotifications([
        {
          id: "1",
          type: "self_nudge",
          title: "Personal Rhythm",
          message: "You've been less active recently. Your movement data shows a 15% dip compared to your usual baseline.",
          timestamp: Date.now() - 7200000,
          action: "Log a Walk",
        },
        {
          id: "2",
          type: "peer_nudge",
          title: "Circle Insight",
          message: "Someone in your circle might need a check-in. Alex hasn't shared a pulse update in 3 days.",
          timestamp: Date.now() - 18000000,
          person: { name: "Alex Thompson", lastActive: "Tuesday" },
        },
      ]);
    } else if (state === USER_STATES.DROPPING) {
      setNotifications([
        {
          id: "1",
          type: "self_nudge",
          title: "Personal Rhythm",
          message: "Your activity is decreasing. Consider logging more activities to stay on track.",
          timestamp: Date.now() - 3600000,
        },
      ]);
    } else {
      setNotifications([]);
    }
  }, []);

  const toggleDemoMenu = useCallback(() => {
    setShowDemoMenu((prev) => !prev);
  }, []);

  const addToCircle = useCallback((user) => {
    if (circle.length < 5) {
      setCircle((prev) => [...prev, user]);
    }
  }, [circle]);

  const removeFromCircle = useCallback((userId) => {
    setCircle((prev) => prev.filter((u) => u.id !== userId));
  }, []);

  const stateInfo = useMemo(() => {
    switch (currentState) {
      case USER_STATES.ACTIVE:
        return { 
          label: "Active", 
          text: "You're on track", 
          color: colors.success, 
          bgColor: colors.successLight, 
          icon: "check" 
        };
      case USER_STATES.DROPPING:
        return { 
          label: "Dropping Off", 
          text: "Activity decreasing", 
          color: colors.warning, 
          bgColor: colors.warningLight, 
          icon: "trending-down" 
        };
      case USER_STATES.DISENGAGED:
        return { 
          label: "Disengaged", 
          text: "You've been less active lately", 
          color: colors.error, 
          bgColor: colors.errorLight, 
          icon: "warning" 
        };
      default:
        return { 
          label: "Active", 
          text: "You're on track", 
          color: colors.success, 
          bgColor: colors.successLight, 
          icon: "check" 
        };
    }
  }, [currentState]);

  const value = {
    currentState,
    streak,
    activities,
    circle,
    notifications,
    showDemoMenu,
    focusLevel,
    setFocusLevel,
    selectedDuration,
    setSelectedDuration,
    addActivity,
    cycleState,
    setSpecificState,
    toggleDemoMenu,
    addToCircle,
    removeFromCircle,
    stateInfo,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppStateContext = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppStateContext must be used within AppStateProvider");
  }
  return context;
};