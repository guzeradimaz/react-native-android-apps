import React from 'react';
import {View, Text, StyleSheet, Platform} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {GradientBackground} from '@/components/ui/GradientBackground';
import {
  ExploreIcon,
  LessonsIcon,
  FormulasIcon,
  QuizIcon,
  ProfileIcon,
} from '@/components/svg/TabIcons';
import {colors, typography, spacing, elevation} from '@/theme';

const TAB_ICONS = [ExploreIcon, LessonsIcon, FormulasIcon, QuizIcon, ProfileIcon];
const TAB_LABELS = ['Explore', 'Lessons', 'Formulas', 'Quiz', 'Profile'];
const CENTER_INDEX = 2;

export const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {paddingBottom: Math.max(insets.bottom, 8)},
      ]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const IconComponent = TAB_ICONS[index];
        const label = TAB_LABELS[index];
        const isCenter = index === CENTER_INDEX;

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

        if (isCenter) {
          return (
            <AnimatedPressable
              key={route.key}
              onPress={onPress}
              style={styles.centerTab}
              scaleValue={0.9}>
              <GradientBackground
                colors={['#F43F5E', '#FB7185']}
                style={styles.centerButton}>
                <IconComponent size={26} color={colors.white} />
              </GradientBackground>
              <Text
                style={[
                  styles.label,
                  {color: focused ? colors.primary : colors.textMuted},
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
            <IconComponent
              size={24}
              color={focused ? colors.tabActive : colors.tabInactive}
            />
            <Text
              style={[
                styles.label,
                {color: focused ? colors.tabActive : colors.tabInactive},
              ]}>
              {label}
            </Text>
          </AnimatedPressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    ...elevation.lg,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  centerTab: {
    flex: 1,
    alignItems: 'center',
    marginTop: -20,
    gap: 4,
  },
  centerButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#F43F5E',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  label: {
    ...typography.micro,
    fontSize: 10,
  },
});
