import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Scan, Plus, Trash} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {EmptyState} from '@/components/common/EmptyState';
import {fileTypeColors} from '@/theme';
import {useTheme} from '@/theme';
import {listScans, deleteScan} from '@/services/pdfService';
import {formatDate} from '@/utils/formatters';
import {useScannerStore} from '@/stores/useScannerStore';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48 - 12) / 2;
const CARD_HEIGHT = CARD_WIDTH * 1.2;

interface ScanItem {
  name: string;
  path: string;
  pageCount: number;
  createdAt: number;
  thumbnailPath: string;
}

export function ScannerHomeScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const {clearSession} = useScannerStore();
  const [scans, setScans] = useState<ScanItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadScans = useCallback(async () => {
    const result = await listScans();
    setScans(result);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    loadScans();
  }, [loadScans]);

  const handleNewScan = useCallback(() => {
    clearSession();
    navigation.navigate('CameraScan');
  }, [clearSession, navigation]);

  const handleDeleteScan = useCallback(
    async (scan: ScanItem) => {
      await deleteScan(scan.path);
      loadScans();
    },
    [loadScans],
  );

  return (
    <Screen padding={false}>
      <View style={[styles.header, {paddingHorizontal: 16}]}>
        <Text variant="title1">Scanner</Text>
        <IconButton
          icon={<Plus size={20} color={colors.accent} />}
          onPress={handleNewScan}
          size={36}
        />
      </View>

      {scans.length === 0 ? (
        <EmptyState
          icon={
            <Scan
              size={48}
              color={fileTypeColors.pdf.primary}
              weight="duotone"
            />
          }
          title="No Scans Yet"
          description="Scan documents using your camera and save them as PDF files."
          actionLabel="New Scan"
          onAction={handleNewScan}
        />
      ) : (
        <FlatList
          data={scans}
          numColumns={2}
          keyExtractor={item => item.path}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                loadScans();
              }}
              colors={[colors.accent]}
            />
          }
          renderItem={({item}) => (
            <Pressable
              style={({pressed}) => [
                styles.scanCard,
                {
                  backgroundColor: colors.surface.primary,
                  borderColor: colors.border.default,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
              onPress={() => {}}>
              <Image
                source={{uri: `file://${item.thumbnailPath}`}}
                style={styles.thumbnail}
                resizeMode="cover"
              />
              <View style={styles.scanInfo}>
                <Text variant="caption" numberOfLines={1}>
                  {item.name}
                </Text>
                <View style={styles.scanMeta}>
                  <Text variant="micro" color={colors.text.tertiary}>
                    {item.pageCount} pg · {formatDate(item.createdAt)}
                  </Text>
                  <Pressable onPress={() => handleDeleteScan(item)}>
                    <Trash size={14} color={colors.error} />
                  </Pressable>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}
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
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  gridRow: {
    gap: 12,
    marginBottom: 12,
  },
  scanCard: {
    width: CARD_WIDTH,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
  },
  thumbnail: {
    width: '100%',
    height: CARD_HEIGHT,
  },
  scanInfo: {
    padding: 8,
  },
  scanMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
});
