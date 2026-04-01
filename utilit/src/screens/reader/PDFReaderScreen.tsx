import React, {useCallback, useState, useRef} from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Dimensions,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  ArrowLeft,
  BookmarkSimple,
  ShareNetwork,
  List,
  X,
} from 'phosphor-react-native';
import Pdf from 'react-native-pdf';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {useTheme} from '@/theme';
import {useBookmarkStore} from '@/stores/useBookmarkStore';
import {shareFile} from '@/services/shareService';
import type {RootStackParamList} from '@/types/navigation';
import type {RouteProp} from '@react-navigation/native';

type PDFReaderRoute = RouteProp<RootStackParamList, 'PDFReader'>;

const {width: SCREEN_WIDTH} = Dimensions.get('window');

export function PDFReaderScreen() {
  const {colors, isDark} = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<PDFReaderRoute>();
  const insets = useSafeAreaInsets();
  const {fileId, filePath} = route.params;

  const {
    addBookmark,
    removeBookmark,
    isBookmarked,
    getBookmarks,
    setReadingPosition,
    getReadingPosition,
  } = useBookmarkStore();

  const [currentPage, setCurrentPage] = useState(getReadingPosition(fileId) || 1);
  const [totalPages, setTotalPages] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [loading, setLoading] = useState(true);
  const pdfRef = useRef<any>(null);

  const bookmarked = isBookmarked(fileId, currentPage);
  const bookmarks = getBookmarks(fileId);

  const handlePageChanged = useCallback(
    (page: number) => {
      setCurrentPage(page);
      setReadingPosition(fileId, page);
    },
    [fileId, setReadingPosition],
  );

  const toggleBookmark = useCallback(() => {
    if (bookmarked) {
      removeBookmark(fileId, currentPage);
    } else {
      addBookmark(fileId, currentPage);
    }
  }, [bookmarked, fileId, currentPage, addBookmark, removeBookmark]);

  const handleShare = useCallback(async () => {
    try {
      await shareFile(filePath, 'application/pdf');
    } catch {
      // User cancelled
    }
  }, [filePath]);

  const goToPage = useCallback(
    (page: number) => {
      if (pdfRef.current) {
        pdfRef.current.setPage(page);
      }
      setShowBookmarks(false);
    },
    [],
  );

  const fileName = filePath.split('/').pop() ?? 'Document';

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: isDark ? '#1C1C1E' : '#F2F2F7'},
      ]}>
      {/* PDF Viewer */}
      <Pdf
        ref={pdfRef}
        source={{uri: filePath}}
        page={getReadingPosition(fileId) || 1}
        onLoadComplete={(numberOfPages) => {
          setTotalPages(numberOfPages);
          setLoading(false);
        }}
        onPageChanged={(page) => handlePageChanged(page)}
        onError={() => setLoading(false)}
        onPressLink={() => {}}
        style={styles.pdf}
        enablePaging
        horizontal={false}
        fitPolicy={0}
        spacing={8}
      />

      {/* Tap to toggle controls */}
      <Pressable
        style={styles.tapArea}
        onPress={() => setShowControls(!showControls)}
      />

      {/* Loading */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      )}

      {/* Top Bar */}
      {showControls && (
        <View
          style={[
            styles.topBar,
            {
              paddingTop: insets.top + 8,
              backgroundColor: isDark
                ? 'rgba(0,0,0,0.85)'
                : 'rgba(255,255,255,0.92)',
            },
          ]}>
          <IconButton
            icon={<ArrowLeft size={22} color={colors.text.primary} />}
            onPress={() => navigation.goBack()}
            size={36}
          />
          <Text
            variant="bodyEmphasis"
            numberOfLines={1}
            style={{flex: 1, marginHorizontal: 12}}>
            {fileName}
          </Text>
          <IconButton
            icon={
              <BookmarkSimple
                size={22}
                color={bookmarked ? colors.warning : colors.text.primary}
                weight={bookmarked ? 'fill' : 'regular'}
              />
            }
            onPress={toggleBookmark}
            size={36}
          />
          <IconButton
            icon={<List size={22} color={colors.text.primary} />}
            onPress={() => setShowBookmarks(!showBookmarks)}
            size={36}
            style={{marginLeft: 4}}
          />
          <IconButton
            icon={<ShareNetwork size={22} color={colors.text.primary} />}
            onPress={handleShare}
            size={36}
            style={{marginLeft: 4}}
          />
        </View>
      )}

      {/* Bottom Bar - Page indicator */}
      {showControls && totalPages > 0 && (
        <View
          style={[
            styles.bottomBar,
            {
              paddingBottom: insets.bottom + 8,
              backgroundColor: isDark
                ? 'rgba(0,0,0,0.85)'
                : 'rgba(255,255,255,0.92)',
            },
          ]}>
          <Text variant="bodyEmphasis">
            {currentPage} / {totalPages}
          </Text>

          {/* Simple page slider */}
          <View style={styles.pageSlider}>
            {totalPages <= 20 &&
              Array.from({length: totalPages}, (_, i) => i + 1).map(page => (
                <Pressable
                  key={page}
                  onPress={() => goToPage(page)}
                  style={[
                    styles.pageDot,
                    {
                      backgroundColor:
                        page === currentPage
                          ? colors.accent
                          : colors.border.default,
                      width: page === currentPage ? 10 : 6,
                      height: page === currentPage ? 10 : 6,
                    },
                  ]}
                />
              ))}
          </View>
        </View>
      )}

      {/* Bookmarks Panel */}
      {showBookmarks && (
        <View
          style={[
            styles.bookmarksPanel,
            {
              backgroundColor: colors.surface.primary,
              paddingTop: insets.top + 60,
              paddingBottom: insets.bottom,
            },
          ]}>
          <View style={styles.bookmarksHeader}>
            <Text variant="title3">Bookmarks</Text>
            <IconButton
              icon={<X size={20} color={colors.text.primary} />}
              onPress={() => setShowBookmarks(false)}
              size={32}
            />
          </View>

          {bookmarks.length === 0 ? (
            <View style={styles.emptyBookmarks}>
              <Text variant="callout" color={colors.text.secondary} align="center">
                No bookmarks yet.{'\n'}Tap the bookmark icon to add one.
              </Text>
            </View>
          ) : (
            <FlatList
              data={bookmarks}
              keyExtractor={item => `bm-${item.page}`}
              renderItem={({item}) => (
                <Pressable
                  onPress={() => goToPage(item.page)}
                  style={({pressed}) => [
                    styles.bookmarkItem,
                    {
                      backgroundColor: pressed
                        ? colors.surface.secondary
                        : 'transparent',
                    },
                  ]}>
                  <BookmarkSimple
                    size={18}
                    color={colors.warning}
                    weight="fill"
                  />
                  <View style={{marginLeft: 12, flex: 1}}>
                    <Text variant="bodyEmphasis">
                      Page {item.page}
                    </Text>
                    {item.label && (
                      <Text variant="footnote" color={colors.text.secondary}>
                        {item.label}
                      </Text>
                    )}
                  </View>
                  <Pressable
                    onPress={() => removeBookmark(fileId, item.page)}
                    hitSlop={8}>
                    <X size={16} color={colors.text.tertiary} />
                  </Pressable>
                </Pressable>
              )}
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pdf: {
    flex: 1,
    width: SCREEN_WIDTH,
  },
  tapArea: {
    ...StyleSheet.absoluteFillObject,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  pageSlider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  pageDot: {
    borderRadius: 5,
  },
  bookmarksPanel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: SCREEN_WIDTH * 0.75,
    elevation: 8,
    borderLeftWidth: 0.5,
    borderLeftColor: 'rgba(0,0,0,0.1)',
  },
  bookmarksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  emptyBookmarks: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  bookmarkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});
