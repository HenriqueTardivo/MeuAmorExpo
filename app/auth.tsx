import { Button, Input, Screen, Text } from "@/components/ui";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function AuthScreen() {
  const router = useRouter();
  const signUp = useAppStore((s) => s.signUp);
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");

  // Criar conta = novo usuário → segue para o cadastro (nome/idade/foto).
  const proceed = (userEmail?: string) => {
    signUp(userEmail);
    router.push("/setup");
  };

  return (
    <Screen style={styles.container}>
      <View style={styles.header}>
        <Text variant="title">Bem-vindo(a)</Text>
        <Text variant="muted">Crie sua conta para começar</Text>
      </View>

      <View style={styles.actions}>
        <Button
          label="Continuar com Apple"
          variant="secondary"
          icon={<Ionicons name="logo-apple" size={20} color={colors.ink} />}
          onPress={() => proceed()}
        />
        <Button
          label="Continuar com Google"
          variant="secondary"
          icon={<Ionicons name="logo-google" size={18} color={colors.ink} />}
          onPress={() => proceed()}
        />

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text variant="label">ou</Text>
          <View style={styles.line} />
        </View>

        {showEmail ? (
          <View style={styles.emailBlock}>
            <Input
              label="E-mail"
              placeholder="voce@email.com"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <Button
              label="Criar conta"
              onPress={() => proceed(email || undefined)}
            />
          </View>
        ) : (
          <Button
            label="Continuar com e-mail"
            icon={
              <Ionicons name="mail-outline" size={18} color={colors.white} />
            }
            onPress={() => setShowEmail(true)}
          />
        )}
      </View>

      <Pressable style={styles.footer} onPress={() => router.push("/login")}>
        <Text variant="muted">
          Já tem conta? <Text style={styles.link}>Entrar</Text>
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: "center", gap: spacing.xxl },
  header: { alignItems: "center", gap: spacing.sm },
  actions: { gap: spacing.md },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginVertical: spacing.xs,
  },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  emailBlock: { gap: spacing.md },
  footer: { alignItems: "center" },
  link: { color: colors.primary },
});
