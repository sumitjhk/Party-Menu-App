import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ title, right }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      {right ? <View style={styles.right}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#ff6347',
    paddingTop: 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  title: { color: '#fff', fontSize: 20, fontWeight: '800', flex: 1 },
  right: { marginLeft: 12 }
});