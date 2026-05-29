import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "../../components/common/AppButton";
import { colors, radius, spacing } from "../../constants/theme";

const highlights = [
  {
    title: "Fresh inventory",
    text: "See what is available now from nearby farmers and local sellers.",
  },
  {
    title: "Direct ordering",
    text: "Place an order without extra steps and follow it through checkout.",
  },
  {
    title: "Built for both sides",
    text: "Switch between buyer and farmer flows without leaving the app.",
  },
];

const stats = [
  { value: "120+", label: "active sellers" },
  { value: "24h", label: "fresh updates" },
  { value: "4.8/5", label: "buyer rating" },
];

export default function HomeScreen({ onPrimaryAction, onSecondaryAction }) {
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark} />
          <View>
            <Text style={styles.brandName}>AgriFlow</Text>
            <Text style={styles.brandCaption}>Local produce marketplace</Text>
          </View>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.kicker}>Fresh food, direct from the source</Text>
          <Text style={styles.title}>A cleaner way to buy and sell farm products.</Text>
          <Text style={styles.subtitle}>
            Discover nearby produce, manage orders, and keep farmer and buyer workflows in one simple app.
          </Text>

          <View style={styles.actionsRow}>
            {onPrimaryAction ? <AppButton label="Get Started" onPress={onPrimaryAction} /> : null}
            {onSecondaryAction ? (
              <Pressable style={styles.secondaryButton} onPress={onSecondaryAction}>
                <Text style={styles.secondaryButtonText}>Learn More</Text>
              </Pressable>
            ) : null}
          </View>

          <View style={styles.statsRow}>
            {stats.map((item) => (
              <View key={item.label} style={styles.statCard}>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Why it works</Text>
          <Text style={styles.sectionSubtitle}>A focused experience for buyers and farmers.</Text>
        </View>

        {highlights.map((item) => (
          <View key={item.title} style={styles.featureCard}>
            <Text style={styles.featureTitle}>{item.title}</Text>
            <Text style={styles.featureText}>{item.text}</Text>
          </View>
        ))}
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
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.lg,
    paddingTop: spacing.sm,
  },
  brandMark: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
  },
  brandName: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },
  brandCaption: {
    color: colors.muted,
    marginTop: 2,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  kicker: {
    color: colors.secondary,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "800",
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  actionsRow: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: "center",
    backgroundColor: colors.surface,
  },
  secondaryButtonText: {
    color: colors.text,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#F9F7F1",
    borderRadius: radius.md,
    padding: spacing.md,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 16,
  },
  sectionHeader: {
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },
  sectionSubtitle: {
    marginTop: 4,
    color: colors.muted,
  },
  featureCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 4,
  },
  featureText: {
    color: colors.muted,
    lineHeight: 20,
  },
});