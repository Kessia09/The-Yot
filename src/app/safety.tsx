import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Display, Kicker, TopBar } from '@/components/ui';
import { assistOptions } from '@/data';
import { colors, font, radius, spacing, tracking } from '@/theme';

export default function SafetyScreen() {
  const [active, setActive] = useState(false);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) {
      pulse.stopAnimation();
      pulse.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(pulse, { toValue: 1, duration: 1600, useNativeDriver: true }),
    );
    loop.start();
    return () => loop.stop();
  }, [active, pulse]);

  const ringScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.9] });
  const ringOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] });

  return (
    <View style={styles.flex}>
      <TopBar leftIcon="chevron-back" rightIcon="call-outline" subtitle="Care" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Kicker color={colors.clay}>Always Discreet</Kicker>
          <Display style={{ marginTop: spacing.md }}>Safety & Assistance</Display>
          <Body style={{ marginTop: spacing.md }}>
            Immediate help or quiet support — summoned with a single touch, handled with absolute
            discretion.
          </Body>
        </View>

        {/* Signal button */}
        <View style={styles.signalWrap}>
          {active ? (
            <Animated.View
              style={[styles.ring, { transform: [{ scale: ringScale }], opacity: ringOpacity }]}
            />
          ) : null}
          <Pressable
            onPress={() => setActive((a) => !a)}
            style={({ pressed }) => [styles.signal, active && styles.signalActive, pressed && { opacity: 0.9 }]}>
            <Ionicons name={active ? 'radio' : 'alert'} size={36} color={colors.white} />
            <Text style={styles.signalLabel}>{active ? 'HELP IS COMING' : 'SIGNAL FOR'}</Text>
            <Text style={styles.signalLabelLg}>{active ? '' : 'ASSISTANCE'}</Text>
          </Pressable>
        </View>
        <Text style={styles.signalNote}>
          {active
            ? 'A team member has been alerted to your table and is on the way.'
            : 'Hold to alert our on-site team to your exact location.'}
        </Text>

        {/* Options */}
        <View style={styles.section}>
          {assistOptions.map((opt) => (
            <Pressable key={opt.id} style={({ pressed }) => [styles.optRow, pressed && { opacity: 0.7 }]}>
              <View style={styles.optIcon}>
                <Ionicons name={opt.icon} size={20} color={colors.ink} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.optTitle}>{opt.title}</Text>
                <Text style={styles.optDesc}>{opt.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.stoneLight} />
            </Pressable>
          ))}
        </View>

        <View style={styles.disclaimerBox}>
          <Ionicons name="lock-closed-outline" size={16} color={colors.stone} />
          <Text style={styles.disclaimer}>
            In a life-threatening emergency, always contact local emergency services. THE YOT
            assistance complements, and does not replace, official services.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: spacing.xxxl, alignItems: 'stretch' },
  header: { paddingHorizontal: spacing.lg, marginTop: spacing.lg, alignItems: 'center' },
  signalWrap: { alignItems: 'center', justifyContent: 'center', marginTop: spacing.xxl, height: 220 },
  ring: { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: colors.clay },
  signal: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.clay,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.clay,
    shadowOpacity: 0.4,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  signalActive: { backgroundColor: colors.sageDark },
  signalLabel: {
    fontFamily: font.sansSemi,
    fontSize: 11,
    letterSpacing: tracking.label,
    color: colors.white,
    marginTop: spacing.sm,
  },
  signalLabelLg: {
    fontFamily: font.sansSemi,
    fontSize: 11,
    letterSpacing: tracking.label,
    color: colors.white,
  },
  signalNote: {
    fontFamily: font.serif,
    fontSize: 16,
    lineHeight: 22,
    color: colors.stone,
    textAlign: 'center',
    paddingHorizontal: spacing.xxl,
    marginTop: spacing.lg,
  },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xxl, gap: spacing.md },
  optRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    padding: spacing.lg,
  },
  optIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.canvasAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optTitle: { fontFamily: font.serifSemi, fontSize: 19, color: colors.ink },
  optDesc: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: colors.stone, marginTop: 2 },
  disclaimerBox: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginHorizontal: spacing.lg,
    marginTop: spacing.xxl,
    padding: spacing.lg,
    backgroundColor: colors.canvasAlt,
    borderRadius: radius.md,
  },
  disclaimer: { flex: 1, fontFamily: font.sans, fontSize: 12, lineHeight: 18, color: colors.stone },
});
