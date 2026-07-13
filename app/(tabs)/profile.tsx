import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import { Avatar, Card, Screen, Text } from '@/components/ui';
import { useAppStore } from '@/store/useAppStore';
import { colors, spacing } from '@/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const userName = useAppStore((s) => s.userName);
  const userEmail = useAppStore((s) => s.userEmail);
  const partner = useAppStore((s) => s.partner);
  const notificationsOn = useAppStore((s) => s.notificationsOn);
  const toggleNotifications = useAppStore((s) => s.toggleNotifications);
  const disconnectPartner = useAppStore((s) => s.disconnectPartner);
  const signOut = useAppStore((s) => s.signOut);

  const logout = () => {
    signOut();
    router.replace('/');
  };

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.userHeader}>
          <Avatar name={userName} size={72} />
          <Text variant="heading">{userName}</Text>
          <Text variant="muted">{userEmail}</Text>
        </View>

        <Card padded={false}>
          <Row
            icon="person-outline"
            title="Conta"
            subtitle="Editar nome, foto e e-mail"
            onPress={() => {}}
          />
          <Divider />
          <Row
            icon="heart-outline"
            title="Parceiro(a)"
            subtitle={
              partner.connected
                ? `Conectado(a) com ${partner.name}`
                : 'Não conectado(a)'
            }
            trailing={
              partner.connected ? (
                <Pressable onPress={disconnectPartner}>
                  <Text variant="label" color={colors.primary}>
                    Desconectar
                  </Text>
                </Pressable>
              ) : undefined
            }
          />
        </Card>

        <Card padded={false}>
          <Row
            icon="notifications-outline"
            title="Notificações"
            trailing={
              <Switch
                value={notificationsOn}
                onValueChange={toggleNotifications}
                trackColor={{ true: colors.primary, false: colors.border }}
                thumbColor={colors.white}
              />
            }
          />
          <Divider />
          <Row icon="help-circle-outline" title="Ajuda e suporte" onPress={() => {}} />
          <Divider />
          <Row icon="information-circle-outline" title="Sobre o app" onPress={() => {}} />
        </Card>

        <Card padded={false}>
          <Row
            icon="log-out-outline"
            title="Sair"
            danger
            onPress={logout}
          />
        </Card>
      </ScrollView>
    </Screen>
  );
}

type RowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  onPress?: () => void;
  danger?: boolean;
};

function Row({ icon, title, subtitle, trailing, onPress, danger }: RowProps) {
  const tint = danger ? colors.primary : colors.ink;
  return (
    <Pressable
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
    >
      <Ionicons name={icon} size={22} color={danger ? colors.primary : colors.inkMuted} />
      <View style={styles.rowBody}>
        <Text variant="subtitle" color={tint}>
          {title}
        </Text>
        {subtitle ? <Text variant="label">{subtitle}</Text> : null}
      </View>
      {trailing ?? (onPress ? (
        <Ionicons name="chevron-forward" size={18} color={colors.inkMuted} />
      ) : null)}
    </Pressable>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  userHeader: { alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  rowBody: { flex: 1, gap: 2 },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.xl + spacing.lg,
  },
});
