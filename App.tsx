import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import GridLayout from './src/components/GridLayout';
import ResponsiveHeader from './src/components/ResponsiveHeader';
import AdaptiveLayout from './src/components/AdaptiveLayout';

export default function App() {
  return (
    <SafeAreaProvider>
      <ScrollView>
        <ResponsiveHeader />
        <GridLayout />
        <AdaptiveLayout />
      </ScrollView>
    </SafeAreaProvider>
  );
}