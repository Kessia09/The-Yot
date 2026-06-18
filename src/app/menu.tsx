import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Display, Divider, Kicker, RemoteImage, TopBar } from '@/components/ui';
import { beginnings, IMG, MenuItem, principalDishes, vintages } from '@/data';
import { colors, font, radius, spacing, tracking } from '@/theme';

function Dish({ item }: { item: MenuItem }) {
  return (
    <View style={styles.dish}>
      <View style={styles.dishHead}>
        <Text style={styles.dishName}>{item.name}</Text>
        <View style={styles.dotLeader} />
        <Text style={styles.dishPrice}>${item.price}</Text>
      </View>
      <Text style={styles.dishDesc}>{item.description}</Text>
      {item.tag ? <Text style={styles.dishTag}>{item.tag.toUpperCase()}</Text> : null}
    </View>
  );
}

export default function MenuScreen() {
  return (
    <View style={styles.flex}>
      <TopBar leftIcon="chevron-back" rightIcon="search-outline" subtitle="The Table" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Kicker>In Season · Winter</Kicker>
          <Display style={{ marginTop: spacing.md }}>Curated Culinary Heritage</Display>
          <Body style={{ marginTop: spacing.md }}>
            A menu drawn from memory and terroir, plated with restraint.
          </Body>
        </View>

        {/* Beginnings */}
        <View style={styles.section}>
          <View style={styles.sectionLabelRow}>
            <Text style={styles.sectionTitle}>Beginnings</Text>
            <Divider style={styles.sectionRule} />
          </View>
          {beginnings.map((item) => (
            <Dish key={item.id} item={item} />
          ))}
        </View>

        <RemoteImage uri={IMG.plated} style={styles.feature}>
          <LinearGradient
            colors={['transparent', 'rgba(20,18,12,0.6)']}
            style={StyleSheet.absoluteFill}
          />
          <Text style={styles.featureCaption}>Oyster & Verjus · plated to order</Text>
        </RemoteImage>

        {/* Principal dishes */}
        <View style={styles.section}>
          <View style={styles.sectionLabelRow}>
            <Text style={styles.sectionTitle}>Principal Dishes</Text>
            <Divider style={styles.sectionRule} />
          </View>
          {principalDishes.map((item) => (
            <Dish key={item.id} item={item} />
          ))}
        </View>

        <RemoteImage uri={IMG.ribeye} style={styles.feature}>
          <LinearGradient
            colors={['transparent', 'rgba(20,18,12,0.7)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.featureBlock}>
            <Text style={styles.featureKicker}>THE CUT</Text>
            <Text style={styles.featureTitle}>Dry-Aged Ribeye</Text>
          </View>
        </RemoteImage>

        {/* Vintages */}
        <View style={styles.section}>
          <View style={styles.sectionLabelRow}>
            <Text style={styles.sectionTitle}>Selected Vintages</Text>
            <Divider style={styles.sectionRule} />
          </View>
          {vintages.map((v) => (
            <View key={v.id} style={styles.vintageRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.vintageName}>{v.name}</Text>
                <Text style={styles.vintageYear}>Vintage {v.year}</Text>
              </View>
              <Text style={styles.vintagePrice}>${v.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: spacing.xxxl },
  header: { paddingHorizontal: spacing.lg, marginTop: spacing.lg, alignItems: 'center' },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xxl },
  sectionLabelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg, gap: spacing.md },
  sectionTitle: { fontFamily: font.display, fontSize: 24, color: colors.ink },
  sectionRule: { flex: 1 },
  dish: { marginBottom: spacing.lg },
  dishHead: { flexDirection: 'row', alignItems: 'flex-end' },
  dishName: { fontFamily: font.serifSemi, fontSize: 21, color: colors.ink },
  dotLeader: {
    flex: 1,
    marginHorizontal: spacing.sm,
    marginBottom: 5,
    height: StyleSheet.hairlineWidth,
    borderBottomWidth: 1,
    borderStyle: 'dotted',
    borderColor: colors.line,
  },
  dishPrice: { fontFamily: font.serifSemi, fontSize: 20, color: colors.sage },
  dishDesc: { fontFamily: font.serif, fontSize: 16, color: colors.stone, marginTop: 2 },
  dishTag: {
    fontFamily: font.sansSemi,
    fontSize: 9,
    letterSpacing: tracking.label,
    color: colors.gold,
    marginTop: spacing.sm,
  },
  feature: {
    height: 230,
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    borderRadius: radius.md,
    justifyContent: 'flex-end',
  },
  featureCaption: {
    fontFamily: font.serif,
    fontSize: 14,
    color: colors.onDark,
    padding: spacing.lg,
  },
  featureBlock: { padding: spacing.lg },
  featureKicker: {
    fontFamily: font.sansSemi,
    fontSize: 10,
    letterSpacing: tracking.label,
    color: colors.onDarkSoft,
  },
  featureTitle: { fontFamily: font.display, fontSize: 30, color: colors.onDark, marginTop: 4 },
  vintageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  vintageName: { fontFamily: font.serifSemi, fontSize: 19, color: colors.ink },
  vintageYear: {
    fontFamily: font.sans,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.stoneLight,
    marginTop: 2,
  },
  vintagePrice: { fontFamily: font.serifSemi, fontSize: 19, color: colors.sage },
});
