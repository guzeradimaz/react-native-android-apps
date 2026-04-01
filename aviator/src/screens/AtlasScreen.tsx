import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {aircraftList, Aircraft} from '../data/aircraft';
import {AtlasStackParamList} from '../navigation/AppNavigator';
import {useAppState} from '../hooks/useAppState';
import {colors} from '../theme';

type Nav = NativeStackNavigationProp<AtlasStackParamList, 'AtlasList'>;

const typeLabels: Record<string, string> = {
  fighter: 'Fighter',
  commercial: 'Commercial',
  historic: 'Historic',
  cargo: 'Cargo',
  private: 'Private',
};

const typeColors: Record<string, string> = {
  fighter: '#EF4444',
  commercial: '#3B82F6',
  historic: '#8B5CF6',
  cargo: '#F97316',
  private: '#10B981',
};

function AircraftCard({item, dark, onPress}: {item: Aircraft; dark: boolean; onPress: () => void}) {
  const badgeColor = typeColors[item.type] || '#64748B';
  return (
    <TouchableOpacity
      style={[styles.card, {backgroundColor: dark ? 'rgba(30,41,59,0.7)' : '#FFFFFF'}]}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.cardRow}>
        <View style={[styles.emojiWrap, {backgroundColor: dark ? 'rgba(255,255,255,0.05)' : '#F1F5F9'}]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={[styles.cardName, {color: dark ? '#FFFFFF' : '#0F172A'}]}>
            {item.name}
          </Text>
          <Text style={styles.cardSub}>{item.country} · {item.year}</Text>
        </View>
        <View style={[styles.typeBadge, {backgroundColor: badgeColor + '18'}]}>
          <Text style={[styles.typeText, {color: badgeColor}]}>{typeLabels[item.type]}</Text>
        </View>
      </View>
      <View style={styles.speedRow}>
        <Icon name="speedometer" size={14} color="#94A3B8" />
        <Text style={styles.speedText}>{item.maxSpeed}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function AtlasScreen() {
  const navigation = useNavigation<Nav>();
  const {state} = useAppState();
  const dark = state.settings.darkMode;
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return aircraftList;
    const q = search.toLowerCase();
    return aircraftList.filter(
      a =>
        a.name.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q) ||
        typeLabels[a.type]?.toLowerCase().includes(q),
    );
  }, [search]);

  const bg = dark ? '#0F172A' : '#F1F5F9';

  return (
    <View style={[styles.container, {backgroundColor: bg}]}>
      <View style={[styles.searchWrap, {backgroundColor: dark ? 'rgba(30,41,59,0.7)' : '#FFFFFF'}]}>
        <Icon name="magnify" size={20} color="#94A3B8" style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, {color: dark ? '#E2E8F0' : '#0F172A'}]}
          placeholder="Search aircraft..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Icon name="close-circle" size={18} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <AircraftCard
            item={item}
            dark={dark}
            onPress={() => navigation.navigate('AtlasDetail', {aircraftId: item.id})}
          />
        )}
        contentContainerStyle={[styles.list, {paddingBottom: insets.bottom + 100}]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 48,
    ...Platform.select({
      ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.06, shadowRadius: 4},
      android: {elevation: 2},
    }),
  },
  searchIcon: {marginRight: 10},
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: 48,
  },
  list: {paddingHorizontal: 16},
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
    ...Platform.select({
      ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.06, shadowRadius: 4},
      android: {elevation: 2},
    }),
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emojiWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emoji: {fontSize: 22},
  cardInfo: {flex: 1},
  cardName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  cardSub: {
    fontSize: 12,
    color: '#94A3B8',
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  speedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 56,
    gap: 6,
  },
  speedText: {
    fontSize: 13,
    color: '#94A3B8',
  },
});
