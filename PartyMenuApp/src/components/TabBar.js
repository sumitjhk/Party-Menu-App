import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

/**
 * Tabs with badge counts.
 * props: { tabs: string[], active: string, counts: Record<string, number>, onChange(tab) }
 */
export default function TabBar({ tabs, active, counts = {}, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {tabs.map(tab => {
        const selected = tab === active;
        const count = counts[tab] || 0;
        return (
          <TouchableOpacity key={tab} onPress={() => onChange(tab)} activeOpacity={0.85}>
            <View style={[styles.tab, selected && styles.tabActive]}>
              <Text style={[styles.label, selected && styles.labelActive]}>{tab}</Text>
              <View style={[styles.badge, selected && styles.badgeActive]}>
                <Text style={[styles.badgeText, selected && styles.badgeTextActive]}>{count}</Text>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  tab: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 20,
    borderWidth: 1, borderColor: '#eee',
    paddingHorizontal: 14, paddingVertical: 8, marginRight: 8
  },
  tabActive: { borderColor: '#ff6347', backgroundColor: '#fff8f6' },
  label: { fontWeight: '700', color: '#333' },
  labelActive: { color: '#ff3d1f' },
  badge: {
    marginLeft: 8, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2,
    backgroundColor: '#f2f2f2'
  },
  badgeActive: { backgroundColor: '#ffd5cb' },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#666' },
  badgeTextActive: { color: '#b32b18' }
});
