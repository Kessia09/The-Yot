import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, font, tracking } from '@/theme';

type TabRoute = { key: string; name: string };
type TabBarProps = {
  state: { index: number; routes: TabRoute[] };
  navigation: {
    emit: (event: { type: 'tabPress'; target: string; canPreventDefault: true }) => {
      defaultPrevented: boolean;
    };
    navigate: (name: string) => void;
  };
};

type TabMeta = { label: string; icon: keyof typeof Ionicons.glyphMap };

const TABS: Record<string, TabMeta> = {
  index: { label: 'Home', icon: 'home-outline' },
  menu: { label: 'Dining', icon: 'restaurant-outline' },
  vip: { label: 'VIP', icon: 'diamond-outline' },
  scanner: { label: 'Scan', icon: 'scan-outline' },
  safety: { label: 'Safety', icon: 'shield-checkmark-outline' },
  profile: { label: 'Profile', icon: 'person-outline' },
};

export function YotTabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {state.routes.map((route, index) => {
        const meta = TABS[route.name];
        if (!meta) return null;
        const focused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.item} hitSlop={8}>
            <View style={[styles.pill, focused && styles.pillActive]}>
              <Ionicons
                name={meta.icon}
                size={20}
                color={focused ? colors.onDark : colors.stone}
              />
            </View>
            <Text style={[styles.label, focused && styles.labelActive]} allowFontScaling={false}>
              {meta.label.toUpperCase()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceRaised,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    paddingTop: 10,
    paddingHorizontal: 6,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  pill: {
    width: 46,
    height: 30,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: {
    backgroundColor: colors.sage,
  },
  label: {
    fontFamily: font.sansMed,
    fontSize: 8.5,
    letterSpacing: tracking.tight,
    color: colors.stoneLight,
  },
  labelActive: {
    color: colors.inkSoft,
    fontFamily: font.sansSemi,
  },
});
