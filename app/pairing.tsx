import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Share, StyleSheet, View } from "react-native";

import {
  Button,
  Card,
  Input,
  KeyboardAwareScreen,
  Text,
} from "@/components/ui";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing } from "@/theme";

export default function PairingScreen() {
  const router = useRouter();
  const inviteCode = useAppStore((s) => s.inviteCode);
  const connectPartner = useAppStore((s) => s.connectPartner);
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const goHome = () => router.replace("/(tabs)");

  const copy = async () => {
    await Clipboard.setStringAsync(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const share = () =>
    Share.share({
      message: `Vamos usar o Meu Amor juntos! Meu código de convite é ${inviteCode}`,
    });

  const connect = () => {
    connectPartner();
    goHome();
  };

  return (
    <KeyboardAwareScreen contentStyle={styles.container}>
      <View style={styles.header}>
        <Text variant="title">Conecte-se com seu par</Text>
        <Text variant="muted" style={styles.center}>
          Convide seu par para compartilhar tudo com você: tarefas, datas e
          planos.
        </Text>
      </View>

      <Card style={styles.codeCard}>
        <Text variant="label">Seu código</Text>
        <Text style={styles.code}>{inviteCode}</Text>
        <View style={styles.codeActions}>
          <Button
            label={copied ? "Copiado!" : "Copiar"}
            variant="secondary"
            style={styles.flex}
            icon={
              <Ionicons
                name={copied ? "checkmark" : "copy-outline"}
                size={18}
                color={colors.ink}
              />
            }
            onPress={copy}
          />
          <Button
            label="Compartilhar"
            style={styles.flex}
            icon={
              <Ionicons name="share-outline" size={18} color={colors.white} />
            }
            onPress={share}
          />
        </View>
      </Card>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text variant="label">ou</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.connectBlock}>
        <Input
          label="Já tem um código?"
          placeholder="Digite o código do seu par"
          autoCapitalize="characters"
          value={code}
          onChangeText={setCode}
          returnKeyType="done"
          onSubmitEditing={connect}
        />
        <Button label="Conectar" onPress={connect} />
      </View>
    </KeyboardAwareScreen>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: "center", gap: spacing.xxl },
  header: { alignItems: "center", gap: spacing.sm },
  center: { textAlign: "center" },
  codeCard: {
    alignItems: "center",
    gap: spacing.md,
  },
  code: {
    fontSize: 36,
    letterSpacing: 6,
    color: colors.primary,
    fontFamily: "Poppins_700Bold",
  },
  codeActions: { flexDirection: "row", gap: spacing.md, alignSelf: "stretch" },
  flex: { flex: 1, paddingHorizontal: spacing.md },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  connectBlock: { gap: spacing.md },
});
