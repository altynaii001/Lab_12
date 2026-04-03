import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Image,
} from 'react-native';

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <View style={styles.featureCard}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  );
}

function StatsRow({ isTablet }: { isTablet: boolean }) {
  return (
    <View
      style={[
        styles.statsRow,
        { flexDirection: isTablet ? 'row' : 'column' },
      ]}
    >
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>24</Text>
        <Text style={styles.statLabel}>Projects</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>18</Text>
        <Text style={styles.statLabel}>Clients</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>95%</Text>
        <Text style={styles.statLabel}>Success</Text>
      </View>
    </View>
  );
}

function ResponsiveImage({ isTablet }: { isTablet: boolean }) {
  return (
    <Image
      source={{ uri: 'https://picsum.photos/800/400' }}
      style={[
        styles.image,
        { height: isTablet ? 260 : 180 },
      ]}
      resizeMode="cover"
    />
  );
}

export default function AdaptiveLayout() {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  return (
    <View
      style={[
        styles.container,
        { paddingHorizontal: isTablet ? 24 : 16 },
      ]}
    >
      <Text style={[styles.mainTitle, { fontSize: isTablet ? 30 : 24 }]}>
        Adaptive Layout
      </Text>
      <Text style={[styles.mainSubtitle, { fontSize: isTablet ? 16 : 14 }]}>
        This screen changes for phone and tablet sizes.
      </Text>

      <ResponsiveImage isTablet={isTablet} />

      <StatsRow isTablet={isTablet} />

      <View
        style={[
          styles.featuresContainer,
          { flexDirection: isTablet ? 'row' : 'column' },
        ]}
      >
        <View style={styles.featureWrapper}>
          <FeatureCard
            title="Fast Design"
            description="Responsive layouts adjust smoothly to different screen widths."
          />
        </View>

        <View style={styles.featureWrapper}>
          <FeatureCard
            title="Better UX"
            description="Tablet and phone users get layouts optimized for their device."
          />
        </View>

        <View style={styles.featureWrapper}>
          <FeatureCard
            title="Clean Structure"
            description="Components are separated and reusable for easier development."
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  mainTitle: {
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
    textAlign: 'center',
  },
  mainSubtitle: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    borderRadius: 18,
    marginBottom: 20,
  },
  statsRow: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: '#eef2ff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4338ca',
  },
  statLabel: {
    marginTop: 6,
    fontSize: 14,
    color: '#555',
  },
  featuresContainer: {
    justifyContent: 'space-between',
  },
  featureWrapper: {
    flex: 1,
    marginHorizontal: 4,
    marginBottom: 12,
  },
  featureCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});