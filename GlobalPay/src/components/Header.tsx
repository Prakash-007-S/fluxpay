import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ViewStyle, TextStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  onBackPress?: () => void;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  transparent?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  rightIcon,
  onRightIconPress,
  onBackPress,
  style,
  titleStyle,
  transparent = false,
}) => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, transparent && { backgroundColor: 'transparent' }]}>
      <View style={[styles.container, transparent && { backgroundColor: 'transparent' }, style]}>
        <View style={styles.left}>
          {showBack && (
            <TouchableOpacity onPress={handleBackPress} style={styles.iconButton}>
              <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.center}>
          {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}
        </View>
        <View style={styles.right}>
          {rightIcon && (
            <TouchableOpacity onPress={onRightIconPress} style={styles.iconButton}>
              {rightIcon}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: theme.colors.background,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.m,
    height: 56,
    backgroundColor: theme.colors.background,
  },
  left: {
    flex: 1,
    alignItems: 'flex-start',
  },
  center: {
    flex: 3,
    alignItems: 'center',
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  title: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: '600',
    color: theme.colors.text,
  },
  iconButton: {
    padding: theme.spacing.xs,
  },
});
