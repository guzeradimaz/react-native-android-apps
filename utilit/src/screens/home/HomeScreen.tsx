import React from 'react';
import {View, StyleSheet, Dimensions, Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  Scan,
  FileText,
  ArrowsClockwise,
  Waveform,
  GearSix,
  MagnifyingGlass,
} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Section} from '@/components/layout/Section';
import {Text} from '@/components/ui/Text';
import {Card} from '@/components/ui/Card';
import {IconButton} from '@/components/ui/IconButton';
import {useTheme, fileTypeColors} from '@/theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const CARD_GAP = 12;
const CARD_WIDTH = (SCREEN_WIDTH - 32 - CARD_GAP) / 2;

interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  tint: string;
  tab: string;
}

export function HomeScreen() {
  const {colors, spacing, isDark} = useTheme();
  const navigation = useNavigation<any>();

  const quickActions: QuickAction[] = [
    {
      id: 'scan',
      title: 'Scan Document',
      subtitle: 'Scan & save as PDF',
      icon: <Scan size={24} color={fileTypeColors.pdf.primary} weight="duotone" />,
      color: fileTypeColors.pdf.primary,
      tint: isDark ? fileTypeColors.pdf.tintDark : fileTypeColors.pdf.tintLight,
      tab: 'ScannerTab',
    },
    {
      id: 'reader',
      title: 'PDF Reader',
      subtitle: 'Open & view files',
      icon: <FileText size={24} color={fileTypeColors.pdf.primary} weight="duotone" />,
      color: fileTypeColors.pdf.primary,
      tint: isDark ? fileTypeColors.pdf.tintDark : fileTypeColors.pdf.tintLight,
      tab: 'FilesTab',
    },
    {
      id: 'convert',
      title: 'Convert',
      subtitle: 'Transform any file',
      icon: (
        <ArrowsClockwise
          size={24}
          color={fileTypeColors.document.primary}
          weight="duotone"
        />
      ),
      color: fileTypeColors.document.primary,
      tint: isDark
        ? fileTypeColors.document.tintDark
        : fileTypeColors.document.tintLight,
      tab: 'ConverterTab',
    },
    {
      id: 'audio',
      title: 'Audio Player',
      subtitle: 'Play & manage audio',
      icon: (
        <Waveform
          size={24}
          color={fileTypeColors.audio.primary}
          weight="duotone"
        />
      ),
      color: fileTypeColors.audio.primary,
      tint: isDark
        ? fileTypeColors.audio.tintDark
        : fileTypeColors.audio.tintLight,
      tab: 'PlayerTab',
    },
  ];

  const renderQuickAction = (action: QuickAction, index: number) => (
    <Card
      key={action.id}
      onPress={() => navigation.navigate(action.tab)}
      style={{
        width: CARD_WIDTH,
        height: 100,
        marginRight: index % 2 === 0 ? CARD_GAP : 0,
        marginBottom: CARD_GAP,
      }}>
      <View
        style={[
          styles.iconContainer,
          {backgroundColor: action.tint, borderRadius: 10},
        ]}>
        {action.icon}
      </View>
      <View style={{marginTop: spacing.sm}}>
        <Text variant="bodyEmphasis" numberOfLines={1}>
          {action.title}
        </Text>
        <Text variant="footnote" color={colors.text.secondary} numberOfLines={1}>
          {action.subtitle}
        </Text>
      </View>
    </Card>
  );

  return (
    <Screen scroll padding>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="title1">utilit</Text>
        <IconButton
          icon={<GearSix size={24} color={colors.text.secondary} />}
          onPress={() => {}}
        />
      </View>

      {/* Search Bar */}
      <Pressable
        style={[
          styles.searchBar,
          {backgroundColor: colors.surface.secondary, borderRadius: 10},
        ]}
        onPress={() => {}}>
        <MagnifyingGlass size={20} color={colors.text.tertiary} />
        <Text
          variant="body"
          color={colors.text.tertiary}
          style={{marginLeft: spacing.sm}}>
          Search files...
        </Text>
      </Pressable>

      {/* Quick Actions */}
      <Section title="Tools">
        <View style={styles.actionsGrid}>
          {quickActions.map((action, i) => renderQuickAction(action, i))}
        </View>
      </Section>

      {/* Recent Files - placeholder */}
      <Section title="Recent" actionLabel="See All" onAction={() => {}}>
        <View
          style={[
            styles.emptyRecent,
            {
              backgroundColor: colors.surface.secondary,
              borderRadius: 14,
            },
          ]}>
          <Text variant="callout" color={colors.text.tertiary} align="center">
            No recent files yet
          </Text>
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  iconContainer: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyRecent: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
