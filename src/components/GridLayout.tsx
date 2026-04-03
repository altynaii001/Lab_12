import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

const items = [
  { id: 1, title: 'Card 1', subtitle: 'First item' },
  { id: 2, title: 'Card 2', subtitle: 'Second item' },
  { id: 3, title: 'Card 3', subtitle: 'Third item' },
  { id: 4, title: 'Card 4', subtitle: 'Fourth item' },
  { id: 5, title: 'Card 5', subtitle: 'Fifth item' },
  { id: 6, title: 'Card 6', subtitle: 'Sixth item' },
];

export default function GridLayout() {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const cardWidth = isTablet ? '30%' : '48%';
  const columns = isTablet ? 3 : 2;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Responsive Grid</Text>

      <View style={styles.grid}>
        {items.map((item) => (
          <View key={item.id} style={[styles.card, { width: cardWidth }]}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            <Text style={styles.cardText}>
              This card adapts to screen size.
            </Text>
          </View>
        ))}
      </View>

      <Text style={styles.info}>Columns: {columns}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: '#222',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#222',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
  info: {
    marginTop: 4,
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
  },
});