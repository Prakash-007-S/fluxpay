import React from 'react';
import { View, Text } from 'react-native';

export const DummyScreen = ({ title }: { title: string }) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    <Text>{title} (Coming Soon)</Text>
  </View>
);
