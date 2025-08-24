import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * Tri-state filter: 'ALL' | 'VEG' | 'NON_VEG'
 * onChange(nextState)
 */
export default function FilterPills({ value, onChange }) {
  const is = (t) => value === t;
  return (
    <View style={styles.row}>
      <Pill label="All" active={is('ALL')} onPress={() => onChange('ALL')} />
      <Pill label="Veg" active={is('VEG')} onPress={() => onChange('VEG')} />
      <Pill label="Non-Veg" active={is('NON_VEG')} onPress={() => onChange('NON_VEG')} />
    </View>
  );
}

function Pill({ label, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={[styles.pill, active && styles.pillActive]}>
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingTop: 10 },
  pill: {
    borderWidth: 1, borderColor: '#ddd', backgroundColor: '#fff',
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20
  },
  pillActive: { backgroundColor: '#ffefe9', borderColor: '#ff6347' },
  text: { color: '#444', fontWeight: '600' },
  textActive: { color: '#ff3d1f' }
});