import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { Button, Input, KeyboardAwareScreen, Text } from "@/components/ui";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing } from "@/theme";

export default function LoginScreen() {
  const router = useRouter();
  const login = useAppStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canSubmit = email.trim().length > 0 && password.length > 0;

  const submit = () => {
    // Mock: usuário existente já tem o perfil completo → vai direto ao app.
    login(email.trim());
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAwareScreen
      contentStyle={styles.container}
      floating={
        <Pressable
          style={styles.back}
          onPress={() => router.back()}
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={26} color={colors.ink} />
        </Pressable>
      }
    >
      <View style={styles.header}>
        <Text variant="title">Entrar</Text>
        <Text variant="muted">Acesse sua conta para continuar</Text>
      </View>

      <View style={styles.form}>
        <Input
          label="E-mail"
          placeholder="voce@email.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          label="Senha"
          placeholder="Sua senha"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button label="Entrar" onPress={submit} disabled={!canSubmit} />
      </View>

      <Pressable style={styles.footer} onPress={() => router.replace("/auth")}>
        <Text variant="muted">
          Não tem conta? <Text style={styles.link}>Criar conta</Text>
        </Text>
      </Pressable>
    </KeyboardAwareScreen>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: "center", gap: spacing.xxl },
  back: { position: "absolute", top: spacing.sm, left: spacing.md },
  header: { alignItems: "center", gap: spacing.sm },
  form: { gap: spacing.md },
  footer: { alignItems: "center" },
  link: { color: colors.primary },
});
