import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import { useAuth } from "../../context/AuthContext";
import { colors, radius, spacing } from "../../constants/theme";

export default function RegisterScreen({ navigation }) {
  const { signIn } = useAuth();
  const [role, setRole] = React.useState("buyer");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleRegister = () => {
    signIn(role);
  };

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.kicker}>Create your account</Text>
        <Text style={styles.title}>Join as a buyer or farmer.</Text>
        <Text style={styles.subtitle}>Pick the role that matches how you want to use the app.</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Select account type</Text>
          <View style={styles.roleRow}>
            {[
              { key: "buyer", label: "Buyer" },
              { key: "farmer", label: "Farmer" },
            ].map((item) => (
              <Pressable
                key={item.key}
                style={[styles.roleChip, role === item.key && styles.roleChipActive]}
                onPress={() => setRole(item.key)}
              >
                <Text style={[styles.roleChipText, role === item.key && styles.roleChipTextActive]}>{item.label}</Text>
              </Pressable>
            ))}
          </View>

          <AppInput placeholder="Full name" value={name} onChangeText={setName} />
          <View style={styles.inputSpacer} />
          <AppInput placeholder="Email" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <View style={styles.inputSpacer} />
          <AppInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

          <View style={styles.buttonSpacer}>
            <AppButton label="Create Account" onPress={handleRegister} />
          </View>

          <Pressable style={styles.secondaryLinkRow} onPress={() => navigation.navigate("Login")}>
            <Text style={styles.secondaryLinkText}>Already have an account?</Text>
            <Text style={styles.link}>Sign in</Text>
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
  },
  subtitle: {
    marginTop: spacing.sm,
    color: colors.muted,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.sm,
  },
  roleRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  roleChip: {
    flex: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
    alignItems: "center",
    backgroundColor: colors.surface,
  },
  roleChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  roleChipText: {
    color: colors.text,
    fontWeight: "700",
  },
  roleChipTextActive: {
    color: colors.surface,
  },
  inputSpacer: {
    height: spacing.sm,
  },
  buttonSpacer: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  link: {
    color: colors.primary,
    fontWeight: "700",
  },
  secondaryLinkRow: {
    marginTop: spacing.md,
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  secondaryLinkText: {
    color: colors.muted,
  },
});