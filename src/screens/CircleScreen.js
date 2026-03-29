import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Modal, TextInput, Alert } from "react-native";
import Icon from "../components/Icon";
import { useAppStateContext } from "../state/AppStateContext";
import { colors, spacing } from "../constants";
import { MOCK_USERS } from "../services/mockData";

const CircleScreen = () => {
  const { circle, addToCircle } = useAppStateContext();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBlastModal, setShowBlastModal] = useState(false);
  const [blastMessage, setBlastMessage] = useState("");

  const availableUsers = MOCK_USERS.filter(
    (user) => !circle.find((c) => c.id === user.id)
  );

  const handleAddUser = (user) => {
    if (circle.length < 5) {
      addToCircle(user);
    }
    setShowAddModal(false);
  };

  const handleSendBlast = () => {
    if (blastMessage.trim()) {
      Alert.alert(
        "Message Sent",
        `Your message has been sent to all ${membersData.length} members of your Trusted Circle.`,
        [{ text: "OK", onPress: () => { setShowBlastModal(false); setBlastMessage(""); } }]
      );
    }
  };

  const getMemberInitials = (name) => {
    return name.split(" ").map(n => n[0]).join("").substring(0, 2);
  };

  const membersData = [
    {
      name: "Prof. Julian Vane",
      role: "Frequent collaborator",
      location: "Engineering Quad",
      isPrimary: true,
      icon: "verified_user",
    },
    {
      name: "Elena Rodriguez",
      role: "Project Partner",
      location: "Student Union",
      isPrimary: false,
      icon: "shield_with_heart",
    },
    {
      name: "Dr. Marcus Chen",
      role: "Academic Mentor",
      location: "Library North",
      isPrimary: false,
      icon: "security",
    },
  ];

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
            <TouchableOpacity style={styles.settingsBtn} activeOpacity={0.7}>
              <Icon name="settings" size={20} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
          <View style={styles.headerDivider} />
        </View>

        <View style={styles.editorialHeader}>
          <Text style={styles.title}>Trusted Circle</Text>
          <Text style={styles.subtitle}>
            A private group of individuals who support your campus journey. Your data visibility is limited to those you choose here.
          </Text>
        </View>

        <View style={styles.membersSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Members ({membersData.length})</Text>
            <View style={styles.headerActions}>
              <TouchableOpacity 
                style={styles.messageBlastBtn} 
                activeOpacity={0.7}
                onPress={() => setShowBlastModal(true)}
              >
                <Icon name="campaign" size={14} color={colors.primary} />
                <Text style={styles.messageBlastText}>Message All</Text>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.privacyLink}>Manage Privacy</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.membersList}>
            {membersData.map((member, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.memberCard,
                  { borderLeftWidth: 4, borderLeftColor: member.isPrimary ? colors.primary : colors.surfaceContainerHigh },
                ]}
                activeOpacity={0.8}
              >
                <View style={styles.memberLeft}>
                  <View style={styles.memberAvatar}>
                    <Icon name="person" size={18} color={colors.primary} />
                  </View>
                  <View style={styles.memberInfo}>
                    <View style={styles.memberNameRow}>
                      <Text style={styles.memberName}>{member.name}</Text>
                      <View style={styles.locationBadge}>
                        <View style={styles.locationDot} />
                        <Text style={styles.locationText}>{member.location}</Text>
                      </View>
                    </View>
                    <Text style={styles.memberRole}>{member.role}</Text>
                  </View>
                </View>
                <Icon name={member.icon} size={18} color={colors.outlineVariant} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.integrityCard}>
          <Text style={styles.integrityLabel}>System Integrity</Text>
          <Text style={styles.integrityTitle}>Privacy-First Architecture</Text>
          <Text style={styles.integrityText}>
            Campus Pulse encrypts all collaborator interactions. Your 'Circle' is stored locally and only synced when you initiate an 'Alert' event.
          </Text>
          <TouchableOpacity style={styles.reviewLogBtn} activeOpacity={0.8}>
            <Text style={styles.reviewLogText}>Review Encrypted Log</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.inviteCard} activeOpacity={0.8}>
          <View style={styles.inviteContent}>
            <Text style={styles.inviteTitle}>Expand your network?</Text>
            <Text style={styles.inviteSubtitle}>Invite a peer to join your trusted pulse circle.</Text>
          </View>
          <View style={styles.addToCircleBtn}>
            <Icon name="add" size={16} color={colors.primary} />
            <Text style={styles.addToCircleText}>Add to Circle</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.quoteSection}>
          <Text style={styles.quoteText}>
            "True community is built on the foundation of shared trust and radical transparency within a chosen few."
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={showAddModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowAddModal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Add to Circle</Text>
            <Text style={styles.modalSubtitle}>Select a person you trust</Text>
            
            {availableUsers.map((user) => (
              <TouchableOpacity
                key={user.id}
                style={styles.userOption}
                onPress={() => handleAddUser(user)}
                activeOpacity={0.8}
              >
                <View style={styles.userAvatar}>
                  <Text style={styles.userAvatarText}>
                    {getMemberInitials(user.name)}
                  </Text>
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userTag}>{user.tag}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal
        visible={showBlastModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowBlastModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowBlastModal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Message Blast</Text>
            <Text style={styles.modalSubtitle}>
              Send a message to all {membersData.length} members of your Trusted Circle
            </Text>
            
            <TextInput
              style={styles.blastInput}
              placeholder="Type your message..."
              placeholderTextColor={colors.outlineVariant}
              value={blastMessage}
              onChangeText={setBlastMessage}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            
            <TouchableOpacity
              style={[
                styles.sendBlastBtn,
                !blastMessage.trim() && styles.sendBlastBtnDisabled
              ]}
              onPress={handleSendBlast}
              activeOpacity={0.8}
              disabled={!blastMessage.trim()}
            >
              <Icon name="send" size={16} color={colors.onPrimary} />
              <Text style={styles.sendBlastText}>Send to All Members</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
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
  settingsBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceContainerLow,
    justifyContent: "center",
    alignItems: "center",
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
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
    maxWidth: 300,
  },
  membersSection: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: colors.outline,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  messageBlastBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primaryContainer,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: 4,
    gap: spacing.xs,
  },
  messageBlastText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  privacyLink: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  membersList: {
    gap: spacing.xs,
  },
  memberCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    padding: spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  memberLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerHigh,
    justifyContent: "center",
    alignItems: "center",
  },
  memberInfo: {},
  memberNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    flexWrap: "wrap",
  },
  memberName: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.onSurface,
  },
  locationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: 12,
  },
  locationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary + "66",
  },
  locationText: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  memberRole: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  integrityCard: {
    backgroundColor: colors.primaryContainer,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  integrityLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: colors.onPrimaryContainer,
    marginBottom: spacing.xs,
  },
  integrityTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.onPrimaryContainer,
    marginBottom: spacing.md,
  },
  integrityText: {
    fontSize: 13,
    color: colors.onPrimaryContainer,
    opacity: 0.8,
    lineHeight: 18,
    marginBottom: spacing.lg,
  },
  reviewLogBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: 6,
    alignSelf: "flex-start",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  reviewLogText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#f0f9ff",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  inviteCard: {
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceVariant + "33",
    marginBottom: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  inviteContent: {
    flex: 1,
  },
  inviteTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  inviteSubtitle: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
  addToCircleBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary + "33",
    borderRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  addIcon: {
    fontSize: 16,
    color: colors.primary,
    marginRight: spacing.xs,
    fontWeight: "600",
  },
  addToCircleText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  quoteSection: {
    marginTop: spacing.xl,
    paddingTop: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHigh,
    alignItems: "center",
  },
  quoteText: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    fontStyle: "italic",
    textAlign: "center",
    opacity: 0.6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: spacing.lg,
    paddingTop: spacing.md,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.outlineVariant,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  modalSubtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.lg,
  },
  userOption: {
    flexDirection: "row",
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
  userAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryContainer,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  userAvatarText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.primary,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.onSurface,
    marginBottom: 2,
  },
  userTag: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  blastInput: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 8,
    padding: spacing.md,
    fontSize: 15,
    color: colors.onSurface,
    minHeight: 120,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  sendBlastBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 8,
    gap: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  sendBlastBtnDisabled: {
    backgroundColor: colors.outlineVariant,
    shadowOpacity: 0,
    elevation: 0,
  },
  sendBlastText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.onPrimary,
  },
});

export default CircleScreen;