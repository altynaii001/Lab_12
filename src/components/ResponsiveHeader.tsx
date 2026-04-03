import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ResponsiveHeader() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isTablet = width >= 768;
  const isLandscape = width > 600;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View
        style={[
          styles.header,
          {
            paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
            paddingHorizontal: isTablet ? 24 : 16,
            minHeight: isTablet ? 100 : 80,
          },
        ]}
      >
        <View>
          <Text style={[styles.title, { fontSize: isTablet ? 28 : 22 }]}>
            Responsive Header
          </Text>
          <Text style={[styles.subtitle, { fontSize: isTablet ? 16 : 14 }]}>
            Safe area and adaptive layout
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {isTablet ? 'Tablet' : 'Phone'}
          </Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Top inset: {insets.top}</Text>
        <Text style={styles.infoText}>
          Orientation: {isLandscape ? 'Landscape' : 'Portrait'}
        </Text>
        <Text style={styles.infoText}>Width: {width}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#f7f7f7',
  },
  header: {
    backgroundColor: '#4f46e5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingBottom: 16,
  },
  title: {
    color: '#ffffff',
    fontWeight: '700',
  },
  subtitle: {
    color: '#e5e7eb',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  badgeText: {
    color: '#4f46e5',
    fontWeight: '600',
  },
  infoBox: {
    padding: 16,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
  },
});