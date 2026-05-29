import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import AppButton from "../../components/common/AppButton";
import { colors, radius, spacing } from "../../constants/theme";



const stats = [
  { value: "120+", label: "active sellers" },
  { value: "24h", label: "fresh updates" },
  { value: "4.8/5", label: "buyer rating" },
];

export default function HomeScreen({ onPrimaryAction, onSecondaryAction }) {
  const navigation = useNavigation();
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

       
        <View style={styles.exploreRow}>
          <Pressable style={styles.exploreCard} onPress={() => navigation.navigate("About")}>
            <Text style={styles.exploreCardTitle}>About Us</Text>
          </Pressable>
          <Pressable style={styles.exploreCard} onPress={() => navigation.navigate("Features")}>
            <Text style={styles.exploreCardTitle}>Key Features</Text>
          </Pressable>
        </View>
        <View style={styles.exploreRow}>
          <Pressable style={styles.exploreCard} onPress={() => navigation.navigate("ProductLanding")}>
            <Text style={styles.exploreCardTitle}>Our Products</Text>
          </Pressable>
          <Pressable style={styles.exploreCard} onPress={() => navigation.navigate("Contact")}>
            <Text style={styles.exploreCardTitle}>Contact Info</Text>
          </Pressable>
        </View>
        <View style={styles.exploreRow}>
          <Pressable style={[styles.exploreCard, { flex: 1 }]} onPress={() => navigation.navigate("ContactForm")}>
            <Text style={styles.exploreCardTitle}>Get in Touch (Contact Form)</Text>
          </Pressable>
        </View>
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
  exploreRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  exploreCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 60,
  },
  exploreCardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
});