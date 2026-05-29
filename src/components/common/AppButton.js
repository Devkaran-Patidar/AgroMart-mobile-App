import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

import { colors, radius, spacing } from "../../constants/theme";

export default function AppButton({ label, onPress }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
  },
  label: {
    color: colors.surface,
    fontWeight: "700",
  },
});