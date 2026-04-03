# Lab 12 - React Native Styling and Responsive Layouts

## Overview
This project demonstrates responsive design techniques in React Native using Flexbox, Safe Area handling, and adaptive layouts for different screen sizes.

## Implemented Components

### 1. GridLayout
A responsive grid built with Flexbox.
- Uses `useWindowDimensions()`
- Shows 2 columns on phone
- Shows 3 columns on tablet
- Uses `flexWrap` and `justifyContent`

### 2. ResponsiveHeader
A responsive header with safe area support.
- Uses `SafeAreaView`
- Uses `useSafeAreaInsets()`
- Uses `Platform` and `StatusBar`
- Adapts spacing and font sizes for screen size

### 3. AdaptiveLayout
An adaptive layout for different devices.
- Includes reusable `FeatureCard`
- Includes `StatsRow`
- Includes `ResponsiveImage`
- Changes layout for phone and tablet

## Responsive Design Principles Used
- Flexbox layout
- Safe area support
- Adaptive sizing
- Reusable components
- Screen width detection with `useWindowDimensions`

## Files
- `src/components/GridLayout.tsx`
- `src/components/ResponsiveHeader.tsx`
- `src/components/AdaptiveLayout.tsx`

## Result
The application works correctly in:
- phone portrait
- phone landscape
- tablet layout