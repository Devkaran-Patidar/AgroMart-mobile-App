import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";
import { colors, radius, spacing } from "../../constants/theme";

export default function ProfileScreen() {
  const { role, signOut } = useAuth();

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>Account</Text>
        <Text style={styles.title}>Profile and access settings.</Text>
        <Text style={styles.subtitle}>You are currently signed in as a {role}.</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Session</Text>
          <Text style={styles.sectionText}>Use this area for account settings, support, and logout actions.</Text>

          <View style={styles.buttonSpacer}>
            <AppButton label="Log Out" onPress={signOut} />
          </View>
        </View>

        <Pressable style={styles.linkCard} onPress={signOut}>
          <Text style={styles.linkTitle}>Switch account</Text>
          <Text style={styles.linkText}>Sign out and return to the login flow.</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  kicker: {
    color: colors.secondary,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.sm,
    color: colors.muted,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sectionText: {
    color: colors.muted,
    lineHeight: 20,
  },
  buttonSpacer: {
    marginTop: spacing.md,
  },
  linkCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  linkTitle: {
    color: colors.primary,
    fontWeight: "700",
    marginBottom: 4,
  },
  linkText: {
    color: colors.muted,
  },
});