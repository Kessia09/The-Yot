import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Kicker, TopBar } from '@/components/ui';
import { recentScans, Scan } from '@/data';
import { colors, font, radius, spacing, tracking } from '@/theme';

const STATUS_COLOR: Record<Scan['status'], string> = {
  verified: colors.success,
  denied: colors.danger,
  pending: colors.warn,
};

const STATUS_ICON: Record<Scan['status'], keyof typeof Ionicons.glyphMap> = {
  verified: 'checkmark-circle',
  denied: 'close-circle',
  pending: 'time',
};

export default function ScannerScreen() {
  const [scanning, setScanning] = useState(false);
  const sweep = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!scanning) {
      sweep.stopAnimation();
      sweep.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(sweep, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(sweep, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [scanning, sweep]);

  const translateY = sweep.interpolate({ inputRange: [0, 1], outputRange: [16, 184] });

  return (
    <View style={styles.flex}>
      <TopBar leftIcon="chevron-back" rightIcon="settings-outline" subtitle="Security" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Kicker color={colors.onDarkSoft}>Door · Entrance I</Kicker>
          <Text style={styles.title}>Security Scanner</Text>
        </View>

        {/* Viewfinder */}
        <View style={styles.viewfinder}>
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />
          <Ionicons name="qr-code-outline" size={86} color={colors.onDarkSoft} />
          {scanning ? <Animated.View style={[styles.sweep, { transform: [{ translateY }] }]} /> : null}
        </View>

        <View style={styles.statusRow}>
          <View style={[styles.statusDot, { backgroundColor: scanning ? colors.warn : colors.success }]} />
          <Text style={styles.statusText}>{scanning ? 'SCANNING…' : 'READY TO SCAN'}</Text>
        </View>

        <Pressable
          onPress={() => setScanning((s) => !s)}
          style={({ pressed }) => [styles.scanBtn, pressed && { opacity: 0.8 }]}>
          <Ionicons name={scanning ? 'stop' : 'scan'} size={18} color={colors.onDark} />
          <Text style={styles.scanBtnText}>{scanning ? 'STOP SCAN' : 'START SCAN'}</Text>
        </Pressable>

        {/* Recent scans */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Recent Scans</Text>
            <Text style={styles.count}>{recentScans.length} TONIGHT</Text>
          </View>

          <View style={styles.list}>
            {recentScans.map((scan) => (
              <View key={scan.id} style={styles.scanRow}>
                <View style={[styles.scanIcon, { backgroundColor: STATUS_COLOR[scan.status] + '1A' }]}>
                  <Ionicons name={STATUS_ICON[scan.status]} size={20} color={STATUS_COLOR[scan.status]} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.scanName}>{scan.name}</Text>
                  <Text style={styles.scanDetail}>{scan.detail}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.scanStatus, { color: STATUS_COLOR[scan.status] }]}>
                    {scan.status.toUpperCase()}
                  </Text>
                  <Text style={styles.scanTime}>{scan.time}</Text>
                </View>
              </View>
            ))}
          </View>

          <Pressable style={styles.logBtn}>
            <Text style={styles.logBtnText}>VIEW FULL SCAN LOG</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.ink} />
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: spacing.xxxl },
  header: { paddingHorizontal: spacing.lg, marginTop: spacing.lg, alignItems: 'center' },
  title: { fontFamily: font.display, fontSize: 32, color: colors.ink, marginTop: spacing.sm },
  viewfinder: {
    height: 240,
    marginHorizontal: spacing.xl,
    marginTop: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  corner: { position: 'absolute', width: 26, height: 26, borderColor: colors.gold },
  tl: { top: 18, left: 18, borderTopWidth: 2, borderLeftWidth: 2 },
  tr: { top: 18, right: 18, borderTopWidth: 2, borderRightWidth: 2 },
  bl: { bottom: 18, left: 18, borderBottomWidth: 2, borderLeftWidth: 2 },
  br: { bottom: 18, right: 18, borderBottomWidth: 2, borderRightWidth: 2 },
  sweep: {
    position: 'absolute',
    left: 24,
    right: 24,
    height: 2,
    backgroundColor: colors.gold,
    shadowColor: colors.gold,
    shadowOpacity: 0.8,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, marginTop: spacing.xl },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontFamily: font.sansSemi, fontSize: 12, letterSpacing: tracking.label, color: colors.inkSoft },
  scanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 52,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: radius.sm,
    backgroundColor: colors.ink,
  },
  scanBtnText: { fontFamily: font.sansSemi, fontSize: 12, letterSpacing: tracking.label, color: colors.onDark },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xxl },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  sectionTitle: { fontFamily: font.display, fontSize: 22, color: colors.ink },
  count: { fontFamily: font.sansSemi, fontSize: 10, letterSpacing: tracking.tight, color: colors.stoneLight },
  list: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
  },
  scanRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.lineSoft,
  },
  scanIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  scanName: { fontFamily: font.serifSemi, fontSize: 18, color: colors.ink },
  scanDetail: { fontFamily: font.sans, fontSize: 12, color: colors.stone, marginTop: 1 },
  scanStatus: { fontFamily: font.sansSemi, fontSize: 10, letterSpacing: 1 },
  scanTime: { fontFamily: font.sans, fontSize: 11, color: colors.stoneLight, marginTop: 2 },
  logBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, marginTop: spacing.lg },
  logBtnText: { fontFamily: font.sansSemi, fontSize: 11, letterSpacing: tracking.label, color: colors.ink },
});
