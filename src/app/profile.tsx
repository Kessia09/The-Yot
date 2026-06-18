import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Kicker, TopBar } from '@/components/ui';
import { member } from '@/data';
import { colors, font, radius, spacing, tracking } from '@/theme';

type Toggle = { id: string; label: string; desc: string; value: boolean };

export default function ProfileScreen() {
  const [prefs, setPrefs] = useState<Toggle[]>([
    { id: 'p1', label: 'Concierge Updates', desc: 'Reservation reminders and table notes', value: true },
    { id: 'p2', label: 'Seasonal Menus', desc: 'A note when the menu changes', value: true },
    { id: 'p3', label: 'Event Invitations', desc: 'Private tastings and openings', value: false },
  ]);
  const [privacy, setPrivacy] = useState<Toggle[]>([
    { id: 'd1', label: 'Face on Entry', desc: 'Use stored likeness for faster entry', value: true },
    { id: 'd2', label: 'Usage Analytics', desc: 'Help refine the experience', value: false },
  ]);

  const flip = (set: typeof setPrefs) => (id: string) =>
    set((arr) => arr.map((t) => (t.id === id ? { ...t, value: !t.value } : t)));

  return (
    <View style={styles.flex}>
      <TopBar leftIcon="chevron-back" rightIcon="create-outline" subtitle="Account" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Identity */}
        <View style={styles.identity}>
          <View style={styles.avatarRing}>
            <Image source={{ uri: member.avatar }} style={styles.avatar} contentFit="cover" />
          </View>
          <Text style={styles.name}>{member.name}</Text>
          <View style={styles.badge}>
            <Ionicons name="diamond" size={11} color={colors.gold} />
            <Text style={styles.badgeText}>{member.tier.toUpperCase()}</Text>
          </View>
        </View>

        {/* Membership status */}
        <View style={styles.section}>
          <Kicker>Membership Status</Kicker>
          <View style={styles.statCard}>
            <Stat label="Member ID" value={member.memberId} />
            <View style={styles.statDivider} />
            <Stat label="Member Since" value={member.since} />
            <View style={styles.statDivider} />
            <Stat label="Standing" value="Active" accent />
          </View>
        </View>

        <ToggleGroup title="Preferences" items={prefs} onToggle={flip(setPrefs)} />
        <ToggleGroup title="Privacy & Data" items={privacy} onToggle={flip(setPrivacy)} />

        {/* Links */}
        <View style={styles.section}>
          <View style={styles.linkList}>
            <LinkRow icon="document-text-outline" label="Terms of Service" />
            <LinkRow icon="shield-outline" label="Privacy Policy" />
            <LinkRow icon="help-circle-outline" label="Contact Concierge" last />
          </View>
        </View>

        <Pressable style={({ pressed }) => [styles.signOut, pressed && { opacity: 0.7 }]}>
          <Text style={styles.signOutText}>SIGN OUT</Text>
        </Pressable>

        <Text style={styles.version}>THE YOT · v1.0.0</Text>
      </ScrollView>
    </View>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label.toUpperCase()}</Text>
      <Text style={[styles.statValue, accent && { color: colors.sage }]}>{value}</Text>
    </View>
  );
}

function ToggleGroup({
  title,
  items,
  onToggle,
}: {
  title: string;
  items: Toggle[];
  onToggle: (id: string) => void;
}) {
  return (
    <View style={styles.section}>
      <Kicker>{title}</Kicker>
      <View style={styles.toggleCard}>
        {items.map((t, i) => (
          <View key={t.id} style={[styles.toggleRow, i < items.length - 1 && styles.rowBorder]}>
            <View style={{ flex: 1, paddingRight: spacing.md }}>
              <Text style={styles.toggleLabel}>{t.label}</Text>
              <Text style={styles.toggleDesc}>{t.desc}</Text>
            </View>
            <Switch
              value={t.value}
              onValueChange={() => onToggle(t.id)}
              trackColor={{ false: colors.line, true: colors.sage }}
              thumbColor={colors.surfaceRaised}
              ios_backgroundColor={colors.line}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

function LinkRow({
  icon,
  label,
  last,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  last?: boolean;
}) {
  return (
    <Pressable style={({ pressed }) => [styles.linkRow, !last && styles.rowBorder, pressed && { opacity: 0.6 }]}>
      <Ionicons name={icon} size={18} color={colors.inkSoft} />
      <Text style={styles.linkLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={colors.stoneLight} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: spacing.xxxl },
  identity: { alignItems: 'center', marginTop: spacing.lg },
  avatarRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: { width: '100%', height: '100%', borderRadius: 50, backgroundColor: colors.canvasAlt },
  name: { fontFamily: font.display, fontSize: 28, color: colors.ink, marginTop: spacing.md },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.gold,
    backgroundColor: colors.surface,
  },
  badgeText: { fontFamily: font.sansSemi, fontSize: 9.5, letterSpacing: tracking.label, color: colors.inkSoft },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xxl, gap: spacing.md },
  statCard: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    paddingVertical: spacing.lg,
  },
  stat: { flex: 1, alignItems: 'center' },
  statDivider: { width: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  statLabel: { fontFamily: font.sans, fontSize: 9, letterSpacing: 1.2, color: colors.stoneLight },
  statValue: { fontFamily: font.serifSemi, fontSize: 17, color: colors.ink, marginTop: 4 },
  toggleCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
  },
  toggleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.lg },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.lineSoft },
  toggleLabel: { fontFamily: font.serifSemi, fontSize: 18, color: colors.ink },
  toggleDesc: { fontFamily: font.sans, fontSize: 12, color: colors.stone, marginTop: 1 },
  linkList: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
  },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg },
  linkLabel: { flex: 1, fontFamily: font.sansMed, fontSize: 14, color: colors.inkSoft },
  signOut: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xxl,
    height: 50,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.clay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: { fontFamily: font.sansSemi, fontSize: 12, letterSpacing: tracking.label, color: colors.clay },
  version: {
    fontFamily: font.sans,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.stoneLight,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
