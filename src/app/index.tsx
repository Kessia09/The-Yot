import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  Body,
  Card,
  Display,
  Divider,
  Kicker,
  OutlineButton,
  PrimaryButton,
  RemoteImage,
  TopBar,
} from '@/components/ui';
import { environments, IMG } from '@/data';
import { colors, font, radius, spacing, tracking } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.flex}>
      <TopBar leftIcon="menu" rightIcon="bookmark-outline" subtitle="The House" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <RemoteImage uri={IMG.heroArch} style={styles.hero}>
          <LinearGradient
            colors={['transparent', 'rgba(20,18,12,0.55)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroLabel}>
            <Text style={styles.heroEst}>EST. 1984</Text>
          </View>
        </RemoteImage>

        {/* Intro */}
        <View style={styles.section}>
          <Kicker>Rooted · 1984</Kicker>
          <Display style={{ marginTop: spacing.md }}>A Legacy of{'\n'}Grounded Elegance</Display>
          <Body style={{ marginTop: spacing.lg }}>
            Experience the intersection of architectural permanence and culinary refinement. THE YOT
            offers a sanctuary of stone, silk, and the quiet luxury of considered service.
          </Body>
          <View style={styles.actions}>
            <PrimaryButton label="Reserve a Table" onPress={() => router.push('/vip')} style={styles.flex} />
            <OutlineButton label="The Menu" onPress={() => router.push('/menu')} style={styles.flex} />
          </View>
        </View>

        {/* Cellar feature */}
        <View style={styles.section}>
          <Kicker color={colors.stone}>View the Cellar</Kicker>
        </View>
        <RemoteImage uri={IMG.cellar} style={styles.cellar}>
          <LinearGradient
            colors={['rgba(20,18,12,0.1)', 'rgba(20,18,12,0.75)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.cellarText}>
            <Text style={styles.cellarTitle}>The Vaulted Archive</Text>
            <Text style={styles.cellarSub}>Over four thousand bottles, kept in stone.</Text>
          </View>
        </RemoteImage>

        {/* Curated environments */}
        <View style={styles.section}>
          <Kicker>Curated Environments</Kicker>
          <Body style={{ marginTop: spacing.sm, marginBottom: spacing.lg }}>
            Three distinct rooms, each with its own temperament and tempo.
          </Body>
          <View style={{ gap: spacing.md }}>
            {environments.map((env) => (
              <RemoteImage key={env.id} uri={env.image} style={styles.envCard}>
                <LinearGradient
                  colors={['transparent', 'rgba(20,18,12,0.8)']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.envText}>
                  <Text style={styles.envName}>{env.name}</Text>
                  <Text style={styles.envTag}>{env.tagline}</Text>
                </View>
              </RemoteImage>
            ))}
          </View>
        </View>

        {/* Private affairs */}
        <View style={styles.section}>
          <Card style={styles.affairs}>
            <Kicker>Private Affairs</Kicker>
            <Text style={styles.affairsTitle}>Host your most significant occasions in our reserved
              salons.</Text>
            <Body style={{ marginTop: spacing.sm }}>
              From intimate dinners to milestone celebrations, our team curates every detail.
            </Body>
            <OutlineButton label="Enquire" style={{ marginTop: spacing.lg }} />
          </Card>
        </View>

        {/* Closing */}
        <View style={styles.footer}>
          <Divider />
          <Text style={styles.footerKicker}>THE YOT COLLECTION</Text>
          <Text style={styles.footerTitle}>Roots & Stone</Text>
          <Text style={styles.footerNote}>
            A house built on permanence — in design, in flavour, and in welcome.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: spacing.xxxl },
  hero: {
    height: 360,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.md,
    justifyContent: 'flex-end',
  },
  heroLabel: { padding: spacing.lg },
  heroEst: {
    fontFamily: font.sansSemi,
    fontSize: 11,
    letterSpacing: tracking.label,
    color: colors.onDark,
  },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xxl },
  actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  cellar: {
    height: 220,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.md,
    justifyContent: 'flex-end',
  },
  cellarText: { padding: spacing.lg },
  cellarTitle: {
    fontFamily: font.display,
    fontSize: 28,
    color: colors.onDark,
  },
  cellarSub: {
    fontFamily: font.serif,
    fontSize: 16,
    color: colors.onDarkSoft,
    marginTop: spacing.xs,
  },
  envCard: { height: 150, borderRadius: radius.md, justifyContent: 'flex-end' },
  envText: { padding: spacing.lg },
  envName: { fontFamily: font.display, fontSize: 24, color: colors.onDark },
  envTag: {
    fontFamily: font.serif,
    fontSize: 15,
    color: colors.onDarkSoft,
    marginTop: 2,
  },
  affairs: { backgroundColor: colors.surface },
  affairsTitle: {
    fontFamily: font.display,
    fontSize: 22,
    lineHeight: 28,
    color: colors.ink,
    marginTop: spacing.md,
  },
  footer: { paddingHorizontal: spacing.lg, marginTop: spacing.xxxl, alignItems: 'center' },
  footerKicker: {
    fontFamily: font.sansSemi,
    fontSize: 10,
    letterSpacing: tracking.label,
    color: colors.gold,
    marginTop: spacing.xl,
  },
  footerTitle: {
    fontFamily: font.display,
    fontSize: 30,
    color: colors.ink,
    marginTop: spacing.sm,
  },
  footerNote: {
    fontFamily: font.serif,
    fontSize: 16,
    lineHeight: 24,
    color: colors.stone,
    textAlign: 'center',
    marginTop: spacing.sm,
    maxWidth: 280,
  },
});
