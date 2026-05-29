import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";
import { colors, radius, spacing } from "../../constants/theme";

export default function BuyerHomeScreen({ navigation }) {
  const { signOut } = useAuth();

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>Buyer dashboard</Text>
        <Text style={styles.title}>Find products and place orders fast.</Text>
        <Text style={styles.subtitle}>Use this home screen as the launch point for buying flow navigation.</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Quick actions</Text>
          <View style={styles.actionGap}>
            <AppButton label="Browse Products" onPress={() => navigation.navigate("Products")} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Open Cart" onPress={() => navigation.navigate("Cart")} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Order History" onPress={() => navigation.navigate("Orders")} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Shop Now" onPress={() => navigation.navigate("ShopNow")} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Order Receipt" onPress={() => navigation.navigate("Receipt", { orderId: "101" })} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Product Details" onPress={() => navigation.navigate("ProductDetails", { id: "1" })} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Notifications" onPress={() => navigation.navigate("Notifications")} />
          </View>
          <View style={styles.actionGap}>
            <AppButton label="Visit Store" onPress={() => navigation.navigate("VisitStore", { id: "1" })} />
          </View>
        </View>

        <Pressable style={styles.logoutCard} onPress={signOut}>
          <Text style={styles.logoutTitle}>Log out</Text>
          <Text style={styles.logoutText}>Return to the welcome and login screens.</Text>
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
    marginBottom: spacing.sm,
  },
  actionGap: {
    marginBottom: spacing.sm,
  },
  logoutCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logoutTitle: {
    color: colors.primary,
    fontWeight: "700",
    marginBottom: 4,
  },
  logoutText: {
    color: colors.muted,
  },
});