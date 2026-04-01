import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Platform } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, spacing, borderRadius } from '../app/theme';
import TabIcon from '../components/common/TabIcon';

const TAB_CONFIG: Record<string, { icon: 'forest' | 'focus' | 'tasks' | 'stats' | 'shop'; label: string }> = {
  Forest: { icon: 'forest', label: 'Forest' },
  Focus: { icon: 'focus', label: 'Focus' },
  Tasks: { icon: 'tasks', label: 'Tasks' },
  Stats: { icon: 'stats', label: 'Stats' },
  Shop: { icon: 'shop', label: 'Shop' },
};

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      <View style={styles.tabBarWrapper}>
        {/* Blur background */}
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="light"
          blurAmount={25}
          reducedTransparencyFallbackColor={Colors.cardDark}
        />
        <View style={styles.blurOverlay} />

        <View style={styles.tabBar}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;
            const config = TAB_CONFIG[route.name] || { icon: 'forest' as const, label: route.name };
            const isFocusTab = route.name === 'Focus';

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            if (isFocusTab) {
              return (
                <TouchableOpacity
                  key={route.key}
                  onPress={onPress}
                  activeOpacity={0.7}
                  style={styles.focusTabWrapper}
                >
                  <View style={[styles.focusTab, isFocused && styles.focusTabActive]}>
                    {isFocused && <View style={styles.focusGlow} />}
                    <TabIcon name="focus" focused={isFocused} size={26} />
                  </View>
                  <Text style={[styles.label, isFocused && styles.labelActive]}>
                    {config.label}
                  </Text>
                </TouchableOpacity>
              );
            }

            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                activeOpacity={0.7}
                style={styles.tab}
              >
                {isFocused && <View style={styles.activeIndicator} />}
                <TabIcon name={config.icon} focused={isFocused} size={22} />
                <Text style={[styles.label, isFocused && styles.labelActive]}>
                  {config.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.md,
  },
  tabBarWrapper: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(240, 238, 233, 0.6)',
  },
  tabBar: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: -6,
    width: 20,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.primaryLight,
  },
  focusTabWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
  },
  focusTab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    position: 'relative',
    overflow: 'hidden',
  },
  focusTabActive: {
    backgroundColor: Colors.primaryLight,
    shadowOpacity: 0.7,
  },
  focusGlow: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    opacity: 0.12,
  },
  label: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginTop: 3,
    letterSpacing: 0.3,
  },
  labelActive: {
    color: Colors.primaryLight,
    fontWeight: '700',
  },
});
