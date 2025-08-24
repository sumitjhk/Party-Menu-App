import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function Button({ title, onPress, variant = 'primary', style }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <View style={[
        styles.base,
        variant === 'primary' ? styles.primary : styles.ghost,
        style
      ]}>
        <Text style={variant === 'primary' ? styles.primaryText : styles.ghostText}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  primary: { backgroundColor: '#ff6347' },
  ghost: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  primaryText: { color: '#fff', fontWeight: '700' },
  ghostText: { color: '#333', fontWeight: '600' }
});