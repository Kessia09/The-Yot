import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ReactNode } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, font, radius, spacing, tracking } from '@/theme';

/** Centered "THE YOT" wordmark bar with optional leading/trailing icon. */
export function TopBar({
  leftIcon,
  rightIcon,
  onLeft,
  onRight,
  subtitle,
}: {
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onLeft?: () => void;
  onRight?: () => void;
  subtitle?: string;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.topbar, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.topbarSide}>
        {leftIcon ? (
          <Pressable hitSlop={10} onPress={onLeft}>
            <Ionicons name={leftIcon} size={20} color={colors.ink} />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.topbarCenter}>
        <Text style={styles.wordmark}>THE YOT</Text>
        {subtitle ? <Text style={styles.wordmarkSub}>{subtitle.toUpperCase()}</Text> : null}
      </View>
      <View style={[styles.topbarSide, { alignItems: 'flex-end' }]}>
        {rightIcon ? (
          <Pressable hitSlop={10} onPress={onRight}>
            <Ionicons name={rightIcon} size={20} color={colors.ink} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

/** Small uppercase tracked-out label used as section "kickers". */
export function Kicker({
  children,
  color = colors.gold,
  style,
}: {
  children: ReactNode;
  color?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text style={[styles.kicker, { color }, style]} allowFontScaling={false}>
      {String(children).toUpperCase()}
    </Text>
  );
}

export function Display({
  children,
  style,
  color = colors.ink,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  color?: string;
}) {
  return <Text style={[styles.display, { color }, style]}>{children}</Text>;
}

export function Title({
  children,
  style,
  color = colors.ink,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  color?: string;
}) {
  return <Text style={[styles.title, { color }, style]}>{children}</Text>;
}

export function Body({
  children,
  style,
  color = colors.stone,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  color?: string;
}) {
  return <Text style={[styles.body, { color }, style]}>{children}</Text>;
}

export function Label({
  children,
  style,
  color = colors.inkSoft,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  color?: string;
}) {
  return <Text style={[styles.label, { color }, style]}>{children}</Text>;
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.divider, style]} />;
}

export function Card({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({
  label,
  onPress,
  dark = false,
  style,
}: {
  label: string;
  onPress?: () => void;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        dark ? styles.btnDark : styles.btnPrimary,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.btnLabel, { color: dark ? colors.onDark : colors.surfaceRaised }]}>
        {label.toUpperCase()}
      </Text>
    </Pressable>
  );
}

export function OutlineButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, styles.btnOutline, pressed && styles.pressed, style]}>
      <Text style={[styles.btnLabel, { color: colors.ink }]}>{label.toUpperCase()}</Text>
    </Pressable>
  );
}

/** Network image with a stone-toned placeholder so failed loads still look intentional. */
export function RemoteImage({
  uri,
  style,
  children,
}: {
  uri: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  return (
    <View style={[styles.imageWrap, style]}>
      <Image
        source={{ uri }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={400}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.canvas,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.lineSoft,
  },
  topbarSide: { width: 40, justifyContent: 'center' },
  topbarCenter: { flex: 1, alignItems: 'center' },
  wordmark: {
    fontFamily: font.sansSemi,
    fontSize: 15,
    letterSpacing: 6,
    color: colors.ink,
  },
  wordmarkSub: {
    fontFamily: font.sans,
    fontSize: 8,
    letterSpacing: tracking.label,
    color: colors.stoneLight,
    marginTop: 3,
  },
  kicker: {
    fontFamily: font.sansSemi,
    fontSize: 11,
    letterSpacing: tracking.label,
  },
  display: {
    fontFamily: font.display,
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  title: {
    fontFamily: font.display,
    fontSize: 26,
    lineHeight: 30,
  },
  body: {
    fontFamily: font.serif,
    fontSize: 18,
    lineHeight: 26,
  },
  label: {
    fontFamily: font.sans,
    fontSize: 13,
    lineHeight: 18,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.line,
    width: '100%',
  },
  card: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    padding: spacing.lg,
  },
  btn: {
    height: 52,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  btnPrimary: { backgroundColor: colors.sage },
  btnDark: { backgroundColor: colors.ink },
  btnOutline: {
    backgroundColor: 'transparent',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.ink,
  },
  btnLabel: {
    fontFamily: font.sansSemi,
    fontSize: 12,
    letterSpacing: tracking.label,
  },
  pressed: { opacity: 0.75 },
  imageWrap: {
    backgroundColor: colors.darkAlt,
    overflow: 'hidden',
  },
});
