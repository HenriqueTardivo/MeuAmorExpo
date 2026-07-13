import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import { StyleSheet, View } from "react-native";

import { Button, Screen, Text } from "@/components/ui";
import { spacing } from "@/theme";

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <Screen style={styles.container}>
      <View style={styles.hero}>
        <LottieView
          source={require("@/assets/lottie/love.json")}
          autoPlay
          loop
          duration={3000}
          style={styles.lottie}
        />

        <Text variant="title" style={styles.title}>
          Compartilhe momentos e crie planos com quem você ama. ♥
        </Text>
      </View>

      <Button label="Começar" onPress={() => router.push("/auth")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: "space-between", paddingBottom: spacing.xxl },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xxl * 2,
  },
  lottie: { width: 300, height: 350 },
  title: {
    textAlign: "center",
    paddingHorizontal: spacing.lg,
    lineHeight: 32,
    fontSize: 22,
  },
});
