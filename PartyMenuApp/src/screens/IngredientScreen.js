import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import Header from '../components/Header';
import DISHES from '../data/dishes';

export default function IngredientScreen({ route }) {
  const { dishId } = route.params;
  const dish = useMemo(() => DISHES.find(d => d.id === dishId), [dishId]);

  if (!dish) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <Header title="Ingredients" />
        <View style={styles.center}><Text>Dish not found.</Text></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fafafa' }}>
      <Header title="Ingredients" />
      <Image source={{ uri: dish.image || 'https://picsum.photos/seed/ing/800/500' }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name}>{dish.name}</Text>
        {!!dish.description && <Text style={styles.desc}>{dish.description}</Text>}
        <Text style={styles.section}>Ingredient List</Text>
        <FlatList
          data={dish.ingredients}
          keyExtractor={(it, idx) => `${dish.id}-${idx}`}
          renderItem={({ item }) => (
            <View style={styles.ingRow}>
              <Text style={styles.ingName}>{item.name}</Text>
              <Text style={styles.ingQty}>{item.qty}</Text>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 200 },
  body: { padding: 16 },
  name: { fontSize: 20, fontWeight: '800', color: '#222' },
  desc: { marginTop: 6, color: '#666' },
  section: { marginTop: 14, marginBottom: 8, fontWeight: '800', color: '#333' },
  ingRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 10, padding: 12,
    borderWidth: 1, borderColor: '#eee', justifyContent: 'space-between'
  },
  ingName: { fontWeight: '700', color: '#333' },
  ingQty: { color: '#666' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});