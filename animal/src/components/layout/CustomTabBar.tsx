import React from 'react';
import {Platform, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BlurView} from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {
  HomeIcon,
  CatalogIcon,
  ArenaIcon,
  QuizIcon,
  FavoritesIcon,
} from '@/components/svg/TabIcons';
import {colors, spacing, typography, elevation} from '@/theme';

const TAB_ICONS = [HomeIcon, CatalogIcon, ArenaIcon, QuizIcon, FavoritesIcon];
const TAB_LABELS = ['Home', 'Catalog', 'Arena', 'Quiz', 'Favorites'];

export function CustomTabBar({state, navigation}: any) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {paddingBottom: Math.max(insets.bottom, 8)},
      ]}>
      {Platform.OS === 'ios' ? (
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="dark"
          blurAmount={30}
          reducedTransparencyFallbackColor="rgba(9, 9, 11, 0.95)"
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.androidBg]} />
      )}
      <View style={styles.bar}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const isArena = index === 2;
          const Icon = TAB_ICONS[index];
          const label = TAB_LABELS[index];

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

          if (isArena) {
            return (
              <AnimatedPressable
                key={route.key}
                onPress={onPress}
                style={styles.arenaTabWrapper}
                scaleDown={0.9}>
                <View style={styles.arenaRing}>
                  <LinearGradient
                    colors={
                      isFocused
                        ? [colors.vsFireStart, colors.vsFireEnd]
                        : ['#2A2A30', '#1E1E24']
                    }
                    style={styles.arenaButton}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 1}}>
                    <Icon
                      size={28}
                      color={isFocused ? colors.white : colors.textSecondary}
                    />
                  </LinearGradient>
                </View>
                <Text
                  style={[
                    styles.label,
                    isFocused && styles.labelArenaActive,
                    {marginTop: 4},
                  ]}>
                  {label}
                </Text>
              </AnimatedPressable>
            );
          }

          return (
            <AnimatedPressable
              key={route.key}
              onPress={onPress}
              style={styles.tab}>
              <Icon
                size={22}
                color={isFocused ? colors.tabActive : colors.tabInactive}
              />
              <Text style={[styles.label, isFocused && styles.labelActive]}>
                {label}
              </Text>
              {isFocused && <View style={styles.activeIndicator} />}
            </AnimatedPressable>
          );
        })}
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
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
  },
  androidBg: {
    backgroundColor: 'rgba(9, 9, 11, 0.95)',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
    gap: 2,
  },
  arenaTabWrapper: {
    flex: 1,
    alignItems: 'center',
    marginTop: -40,
  },
  arenaRing: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: 'rgba(192, 64, 64, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(192, 64, 64, 0.25)',
  },
  arenaButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    ...elevation.lg,
  },
  label: {
    ...typography.micro,
    color: colors.tabInactive,
    fontSize: 10,
  },
  labelActive: {
    color: colors.tabActive,
  },
  labelArenaActive: {
    color: colors.vsFireStart,
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.tabActive,
    marginTop: 2,
  },
});
