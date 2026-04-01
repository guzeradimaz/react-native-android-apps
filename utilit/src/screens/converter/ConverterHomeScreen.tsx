import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  FileText,
  MusicNote,
  Image as ImageIcon,
} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Section} from '@/components/layout/Section';
import {Text} from '@/components/ui/Text';
import {Card} from '@/components/ui/Card';
import {useTheme, fileTypeColors} from '@/theme';

export function ConverterHomeScreen() {
  const {colors, isDark} = useTheme();
  const navigation = useNavigation<any>();

  const categories = [
    {
      id: 'documents',
      title: 'Documents',
      subtitle: 'PDF, TXT, Images',
      screen: 'DocumentConverter',
      icon: (
        <FileText
          size={28}
          color={fileTypeColors.document.primary}
          weight="duotone"
        />
      ),
      tint: isDark
        ? fileTypeColors.document.tintDark
        : fileTypeColors.document.tintLight,
    },
    {
      id: 'audio',
      title: 'Audio',
      subtitle: 'MP3, WAV, AAC, FLAC, OGG',
      screen: 'AudioConverter',
      icon: (
        <MusicNote
          size={28}
          color={fileTypeColors.audio.primary}
          weight="duotone"
        />
      ),
      tint: isDark
        ? fileTypeColors.audio.tintDark
        : fileTypeColors.audio.tintLight,
    },
    {
      id: 'images',
      title: 'Images',
      subtitle: 'JPG, PNG, resize, compress',
      screen: 'ImageConverter',
      icon: (
        <ImageIcon
          size={28}
          color={fileTypeColors.image.primary}
          weight="duotone"
        />
      ),
      tint: isDark
        ? fileTypeColors.image.tintDark
        : fileTypeColors.image.tintLight,
    },
  ];

  return (
    <Screen scroll padding>
      <View style={styles.header}>
        <Text variant="title1">Convert</Text>
      </View>

      <Section title="Choose Category">
        {categories.map(cat => (
          <Card
            key={cat.id}
            onPress={() => navigation.navigate(cat.screen)}
            style={{marginBottom: 12}}>
            <View style={styles.categoryRow}>
              <View
                style={[
                  styles.categoryIcon,
                  {backgroundColor: cat.tint, borderRadius: 12},
                ]}>
                {cat.icon}
              </View>
              <View style={{marginLeft: 16, flex: 1}}>
                <Text variant="title3">{cat.title}</Text>
                <Text variant="footnote" color={colors.text.secondary}>
                  {cat.subtitle}
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
