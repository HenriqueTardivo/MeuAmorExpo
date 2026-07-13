import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import DatePicker from "react-native-date-picker";
import {
  KeyboardAwareScrollView,
  KeyboardStickyView,
} from "react-native-keyboard-controller";

import { Avatar, Button, Screen, Text } from "@/components/ui";
import { formatFullDatePtBr } from "@/lib/countdown";
import { useAppStore } from "@/store/useAppStore";
import { colors, fonts, radius, spacing } from "@/theme";

const STEPS = 3;
const MAX_BIRTH = new Date(); // não permite datas futuras
const DEFAULT_BIRTH = new Date(2000, 0, 1);

export default function SetupScreen() {
  const router = useRouter();
  const completeProfile = useAppStore((s) => s.completeProfile);

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  const canAdvance = useMemo(() => {
    if (step === 0) return name.trim().length > 0;
    if (step === 1) return birthDate !== null;
    return true; // foto é opcional
  }, [step, name, birthDate]);

  const back = () => {
    if (step === 0) router.back();
    else setStep((s) => s - 1);
  };

  const next = () => {
    if (step < STEPS - 1) {
      setStep((s) => s + 1);
      return;
    }
    // Último step: salva o perfil e segue para o pareamento.
    completeProfile({
      name,
      birthDate: birthDate ? birthDate.toISOString().slice(0, 10) : "",
    });
    router.replace("/pairing");
  };

  return (
    <Screen style={styles.container}>
      <View style={styles.top}>
        <Pressable onPress={back} hitSlop={8}>
          <Ionicons name="chevron-back" size={26} color={colors.ink} />
        </Pressable>
        <View style={styles.progress}>
          {Array.from({ length: STEPS }).map((_, i) => (
            <View key={i} style={[styles.dot, i <= step && styles.dotActive]} />
          ))}
        </View>
        <View style={styles.spacer} />
      </View>

      <KeyboardAwareScrollView
        style={styles.body}
        contentContainerStyle={styles.scrollBody}
        keyboardShouldPersistTaps="handled"
        bottomOffset={24}
        showsVerticalScrollIndicator={false}
      >
        {step === 0 && (
          <View style={styles.stepBody}>
            <Text variant="muted" style={styles.hint}>
              Como podemos te chamar?
            </Text>
            <TextInput
              style={styles.fusedInput}
              placeholder="Seu nome"
              placeholderTextColor={colors.inkMuted}
              value={name}
              onChangeText={setName}
              autoFocus
              returnKeyType="next"
              onSubmitEditing={() => canAdvance && next()}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepBody}>
            <Text variant="muted" style={styles.hint}>
              Qual é a sua data de nascimento?
            </Text>
            <Pressable onPress={() => setShowPicker(true)}>
              <Text
                style={[
                  styles.fusedInput,
                  !birthDate && styles.fusedPlaceholder,
                ]}
              >
                {birthDate ? formatFullDatePtBr(birthDate) : "Selecionar data"}
              </Text>
            </Pressable>
            <DatePicker
              modal
              open={showPicker}
              date={birthDate ?? DEFAULT_BIRTH}
              mode="date"
              locale="pt-br"
              title="Selecione a data"
              confirmText="Confirmar"
              cancelText="Cancelar"
              maximumDate={MAX_BIRTH}
              buttonColor={colors.primary}
              dividerColor={colors.primary}
              onConfirm={(date) => {
                setShowPicker(false);
                setBirthDate(date);
              }}
              onCancel={() => setShowPicker(false)}
            />
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepBody}>
            <Text variant="muted" style={styles.hint}>
              Escolha uma foto de perfil
            </Text>
            <View style={styles.avatarPreview}>
              <Avatar name={name || "Você"} size={120} />
            </View>
            <Pressable style={styles.photoBtn} disabled>
              <Ionicons
                name="image-outline"
                size={20}
                color={colors.inkMuted}
              />
              <Text variant="label">Selecionar foto (em breve)</Text>
            </Pressable>
            <View style={styles.presets}>
              {Array.from({ length: 4 }).map((_, i) => (
                <View key={i} style={styles.presetCircle}>
                  <Ionicons
                    name="lock-closed"
                    size={16}
                    color={colors.inkMuted}
                  />
                </View>
              ))}
            </View>
          </View>
        )}
      </KeyboardAwareScrollView>

      <KeyboardStickyView>
        <Button
          label={step === STEPS - 1 ? "Concluir" : "Continuar"}
          onPress={next}
          disabled={!canAdvance}
        />
      </KeyboardStickyView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  spacer: { width: 26 },
  progress: { flexDirection: "row", gap: spacing.sm },
  dot: {
    width: 28,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
  },
  dotActive: { backgroundColor: colors.primary },
  body: { flex: 1 },
  scrollBody: { flexGrow: 1, justifyContent: "center" },
  stepBody: { alignItems: "center", gap: spacing.xl },
  hint: { fontSize: 15 },
  fusedInput: {
    fontFamily: fonts.headingBold,
    fontSize: 30,
    color: colors.ink,
    textAlign: "center",
    paddingVertical: spacing.sm,
    minWidth: 220,
  },
  fusedPlaceholder: { color: colors.inkMuted },
  avatarPreview: { marginVertical: spacing.sm },
  photoBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    opacity: 0.6,
  },
  presets: { flexDirection: "row", gap: spacing.md, marginTop: spacing.sm },
  presetCircle: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
});
