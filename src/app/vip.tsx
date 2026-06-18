import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Display, Divider, Kicker, PrimaryButton, RemoteImage, TopBar } from '@/components/ui';
import { IMG, vipTables } from '@/data';
import { colors, font, radius, spacing, tracking } from '@/theme';

const SLOTS = ['21:30', '22:00', '22:30', '23:00'];

export default function VipScreen() {
  const [selected, setSelected] = useState<string | null>('T04');
  const [guests, setGuests] = useState(4);
  const [slot, setSlot] = useState('21:30');

  const table = useMemo(() => vipTables.find((t) => t.id === selected) ?? null, [selected]);

  return (
    <View style={styles.flex}>
      <TopBar leftIcon="chevron-back" rightIcon="time-outline" subtitle="Reservations" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Kicker>By Invitation</Kicker>
          <Display style={{ marginTop: spacing.md }}>VIP Table Booking</Display>
        </View>

        {/* Floor plan */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.blockTitle}>Floor Plan</Text>
            <View style={styles.legendRow}>
              <View style={[styles.dot, { backgroundColor: colors.sage }]} />
              <Text style={styles.legend}>Open</Text>
              <View style={[styles.dot, { backgroundColor: colors.line, marginLeft: spacing.md }]} />
              <Text style={styles.legend}>Held</Text>
            </View>
          </View>

          <View style={styles.grid}>
            {vipTables.map((t) => {
              const isSel = t.id === selected;
              const held = t.status === 'held';
              return (
                <Pressable
                  key={t.id}
                  disabled={held}
                  onPress={() => {
                    setSelected(t.id);
                    setGuests(Math.min(t.seats, guests));
                  }}
                  style={[
                    styles.table,
                    held && styles.tableHeld,
                    isSel && styles.tableSel,
                  ]}>
                  <Text style={[styles.tableId, isSel && styles.tableIdSel, held && styles.tableTextHeld]}>
                    {t.id}
                  </Text>
                  <Text style={[styles.tableSeats, isSel && styles.tableIdSel, held && styles.tableTextHeld]}>
                    {t.seats} seats
                  </Text>
                  <Text style={[styles.tableZone, isSel && styles.tableZoneSel, held && styles.tableTextHeld]}>
                    {t.zone}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Reservation summary */}
        <View style={styles.section}>
          <Text style={styles.blockTitle}>Reservation Summary</Text>
          <View style={styles.summary}>
            <SummaryRow label="Table" value={table ? `${table.id} · ${table.zone}` : 'Select a table'} />
            <Divider />
            <View style={styles.summaryRow}>
              <Text style={styles.sumLabel}>Guests</Text>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => setGuests((g) => Math.max(1, g - 1))}
                  style={styles.stepBtn}
                  hitSlop={6}>
                  <Ionicons name="remove" size={16} color={colors.ink} />
                </Pressable>
                <Text style={styles.stepValue}>{guests}</Text>
                <Pressable
                  onPress={() => setGuests((g) => Math.min(table?.seats ?? 10, g + 1))}
                  style={styles.stepBtn}
                  hitSlop={6}>
                  <Ionicons name="add" size={16} color={colors.ink} />
                </Pressable>
              </View>
            </View>
            <Divider />
            <View style={styles.summaryCol}>
              <Text style={styles.sumLabel}>Seating · Opening</Text>
              <View style={styles.slots}>
                {SLOTS.map((s) => (
                  <Pressable
                    key={s}
                    onPress={() => setSlot(s)}
                    style={[styles.slot, s === slot && styles.slotSel]}>
                    <Text style={[styles.slotText, s === slot && styles.slotTextSel]}>{s}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>

          <PrimaryButton label="Complete Booking" style={{ marginTop: spacing.lg }} />
          <Text style={styles.fineprint}>
            A refundable deposit secures your table. Cancellations honoured up to 24 hours prior.
          </Text>
        </View>

        <RemoteImage uri={IMG.service} style={styles.service}>
          <LinearGradient
            colors={['transparent', 'rgba(20,18,12,0.75)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.serviceText}>
            <Text style={styles.serviceKicker}>UNRIVALLED SERVICE</Text>
            <Text style={styles.serviceTitle}>A dedicated host, all evening.</Text>
          </View>
        </RemoteImage>
      </ScrollView>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.sumLabel}>{label}</Text>
      <Text style={styles.sumValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: spacing.xxxl },
  header: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xxl },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  blockTitle: { fontFamily: font.display, fontSize: 22, color: colors.ink, marginBottom: spacing.md },
  legendRow: { flexDirection: 'row', alignItems: 'center' },
  legend: { fontFamily: font.sans, fontSize: 11, color: colors.stone, marginLeft: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  table: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    padding: spacing.lg,
  },
  tableHeld: { backgroundColor: colors.canvasAlt, opacity: 0.7 },
  tableSel: { backgroundColor: colors.ink, borderColor: colors.ink },
  tableId: { fontFamily: font.display, fontSize: 22, color: colors.ink },
  tableIdSel: { color: colors.onDark },
  tableSeats: { fontFamily: font.serif, fontSize: 15, color: colors.stone, marginTop: 2 },
  tableZone: {
    fontFamily: font.sans,
    fontSize: 10,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.stoneLight,
    marginTop: spacing.sm,
  },
  tableZoneSel: { color: colors.onDarkSoft },
  tableTextHeld: { color: colors.stoneLight },
  summary: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
  summaryCol: { paddingVertical: spacing.lg },
  sumLabel: { fontFamily: font.sansMed, fontSize: 12, letterSpacing: 1, color: colors.stone, textTransform: 'uppercase' },
  sumValue: { fontFamily: font.serifSemi, fontSize: 18, color: colors.ink },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  stepBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepValue: { fontFamily: font.serifSemi, fontSize: 20, color: colors.ink, minWidth: 18, textAlign: 'center' },
  slots: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  slot: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    alignItems: 'center',
  },
  slotSel: { backgroundColor: colors.sage, borderColor: colors.sage },
  slotText: { fontFamily: font.sansMed, fontSize: 13, color: colors.inkSoft },
  slotTextSel: { color: colors.onDark },
  fineprint: {
    fontFamily: font.serif,
    fontSize: 14,
    lineHeight: 20,
    color: colors.stoneLight,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  service: {
    height: 200,
    marginHorizontal: spacing.lg,
    marginTop: spacing.xxl,
    borderRadius: radius.md,
    justifyContent: 'flex-end',
  },
  serviceText: { padding: spacing.lg },
  serviceKicker: {
    fontFamily: font.sansSemi,
    fontSize: 10,
    letterSpacing: tracking.label,
    color: colors.onDarkSoft,
  },
  serviceTitle: { fontFamily: font.display, fontSize: 24, color: colors.onDark, marginTop: 4 },
});
