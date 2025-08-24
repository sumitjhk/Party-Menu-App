import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Button from './Button';

const PLACEHOLDER = 'https://picsum.photos/seed/rn-dish/600/400';

export default function DishCard({ dish, selected, onToggleSelect, onOpenIngredient }) {
  return (
    <View style={[styles.card, selected && styles.cardSelected]}>
      <Image
        source={{ uri: dish.image || PLACEHOLDER }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name}>{dish.name}</Text>
          <TypeBadge type={dish.type} />
        </View>
        {!!dish.description && <Text style={styles.desc} numberOfLines={2}>{dish.description}</Text>}

        <View style={styles.actions}>
          <Button
            title={selected ? 'Remove' : 'Add'}
            onPress={onToggleSelect}
            variant={selected ? 'ghost' : 'primary'}
            style={{ flex: 1, marginRight: 8 }}
          />
          <Button
            title="Ingredient"
            onPress={onOpenIngredient}
            variant="ghost"
            style={{ flex: 1, marginLeft: 8 }}
          />
        </View>
      </View>
    </View>
  );
}

function TypeBadge({ type }) {
  const veg = type === 'VEG';
  return (
    <View style={[styles.badge, veg ? styles.badgeVeg : styles.badgeNonVeg]}>
      <View style={[styles.dot, veg ? styles.dotVeg : styles.dotNonVeg]} />
      <Text style={[styles.badgeText, veg ? styles.vegText : styles.nonVegText]}>
        {veg ? 'Veg' : 'Non-Veg'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden',
    marginHorizontal: 16, marginVertical: 10,
    borderWidth: 1, borderColor: '#eee', elevation: 2
  },
  cardSelected: { borderColor: '#ff6347' },
  image: { width: '100%', height: 170 },
  body: { padding: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: '#222' },
  desc: { marginTop: 6, color: '#666' },
  actions: { flexDirection: 'row', marginTop: 12 },
  badge: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12
  },
  badgeVeg: { backgroundColor: '#e9f7ef' },
  badgeNonVeg: { backgroundColor: '#fdecea' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  dotVeg: { backgroundColor: '#1e9d55' },
  dotNonVeg: { backgroundColor: '#d93025' },
  badgeText: { fontSize: 12, fontWeight: '700' },
  vegText: { color: '#137a41' },
  nonVegText: { color: '#b12a1f' }
});