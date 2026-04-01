import React from 'react';
import {View, Text, ScrollView, StyleSheet, Platform} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {aircraftList} from '../data/aircraft';
import {AtlasStackParamList} from '../navigation/AppNavigator';
import {useAppState} from '../hooks/useAppState';

type Route = RouteProp<AtlasStackParamList, 'AtlasDetail'>;

const typeColors: Record<string, string> = {
  fighter: '#EF4444',
  commercial: '#3B82F6',
  historic: '#8B5CF6',
  cargo: '#F97316',
  private: '#10B981',
};

const typeLabels: Record<string, string> = {
  fighter: 'Fighter',
  commercial: 'Commercial',
  historic: 'Historic',
  cargo: 'Cargo',
  private: 'Private',
};

function SpecItem({icon, label, value, dark}: {icon: string; label: string; value: string; dark: boolean}) {
  return (
    <View style={[specStyles.item, {backgroundColor: dark ? 'rgba(255,255,255,0.04)' : '#F8FAFC'}]}>
      <Icon name={icon} size={18} color="#94A3B8" />
      <Text style={specStyles.label}>{label}</Text>
      <Text style={[specStyles.value, {color: dark ? '#FFFFFF' : '#0F172A'}]}>{value}</Text>
    </View>
  );
}

export default function AtlasDetailScreen() {
  const route = useRoute<Route>();
  const {state} = useAppState();
  const dark = state.settings.darkMode;
  const aircraft = aircraftList.find(a => a.id === route.params.aircraftId);

  if (!aircraft) {
    return (
      <View style={styles.center}>
        <Text style={{color: '#94A3B8'}}>Aircraft not found</Text>
      </View>
    );
  }

  const bg = dark ? '#0F172A' : '#F1F5F9';
  const cardBg = dark ? 'rgba(30,41,59,0.7)' : '#FFFFFF';
  const badgeColor = typeColors[aircraft.type] || '#64748B';

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: bg}]}
      contentContainerStyle={styles.content}>
      {/* Hero */}
      <View style={[styles.hero, {backgroundColor: dark ? '#1E293B' : '#0F2440'}]}>
        <Text style={styles.heroEmoji}>{aircraft.emoji}</Text>
        <Text style={styles.heroName}>{aircraft.name}</Text>
        <Text style={styles.heroSub}>{aircraft.country} · {aircraft.year}</Text>
        <View style={[styles.typeBadge, {backgroundColor: badgeColor + '20'}]}>
          <Text style={[styles.typeText, {color: badgeColor}]}>{typeLabels[aircraft.type]}</Text>
        </View>
      </View>

      {/* Specs Grid */}
      <View style={styles.specsGrid}>
        <SpecItem icon="speedometer" label="Max Speed" value={aircraft.maxSpeed} dark={dark} />
        <SpecItem icon="map-marker-distance" label="Range" value={aircraft.range} dark={dark} />
        <SpecItem icon="arrow-up-bold" label="Ceiling" value={aircraft.ceiling} dark={dark} />
        <SpecItem icon="calendar" label="Year" value={String(aircraft.year)} dark={dark} />
        <SpecItem icon="earth" label="Country" value={aircraft.country} dark={dark} />
      </View>

      {/* Description */}
      <View style={[styles.descCard, {backgroundColor: cardBg}]}>
        <Text style={[styles.descTitle, {color: dark ? '#FFFFFF' : '#0F172A'}]}>About</Text>
        <Text style={[styles.descText, {color: dark ? '#94A3B8' : '#475569'}]}>
          {aircraft.description}
        </Text>
      </View>
    </ScrollView>
  );
}

const specStyles = StyleSheet.create({
  item: {
    width: '48%',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    alignItems: 'center',
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 6,
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {padding: 16, paddingBottom: 40},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},

  hero: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    marginBottom: 20,
    ...Platform.select({
      ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.15, shadowRadius: 12},
      android: {elevation: 6},
    }),
  },
  heroEmoji: {
    fontSize: 56,
    marginBottom: 12,
  },
  heroName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  heroSub: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
  },
  typeBadge: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 10,
  },
  typeText: {
    fontSize: 13,
    fontWeight: '600',
  },

  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  descCard: {
    borderRadius: 20,
    padding: 20,
    ...Platform.select({
      ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.06, shadowRadius: 4},
      android: {elevation: 2},
    }),
  },
  descTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  descText: {
    fontSize: 15,
    lineHeight: 24,
  },
});
