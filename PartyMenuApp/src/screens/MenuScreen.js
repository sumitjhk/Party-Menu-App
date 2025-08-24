import React, { useMemo, useState } from 'react';
import { View, SafeAreaView, FlatList, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FilterPills from '../components/FilterPills';
import TabBar from '../components/TabBar';
import DishCard from '../components/DishCard';
import Button from '../components/Button';
import DISHES from '../data/dishes';

const MEAL_TABS = ['Starter', 'Main Course', 'Dessert', 'Sides'];

export default function MenuScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Starter');
  const [filter, setFilter] = useState('ALL'); // ALL | VEG | NON_VEG
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState(new Set());

  const byMeal = useMemo(
    () => DISHES.filter(d => d.mealType === activeTab.toUpperCase()),
    [activeTab]
  );

  const filtered = useMemo(() => {
    let list = byMeal;
    if (filter !== 'ALL') {
      list = list.filter(d => d.type === (filter === 'VEG' ? 'VEG' : 'NON_VEG'));
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(d => d.name.toLowerCase().includes(q));
    }
    return list;
  }, [byMeal, filter, query]);

  const countsPerTab = useMemo(() => {
    const map = {};
    for (const tab of MEAL_TABS) map[tab] = 0;
    for (const id of selectedIds) {
      const dish = DISHES.find(d => d.id === id);
      if (dish) {
        const key = toTitle(dish.mealType);
        map[key] = (map[key] || 0) + 1;
      }
    }
    return map;
  }, [selectedIds]);

  const toggleSelect = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const renderItem = ({ item }) => (
    <DishCard
      dish={item}
      selected={selectedIds.has(item.id)}
      onToggleSelect={() => toggleSelect(item.id)}
      onOpenIngredient={() => navigation.navigate('Ingredient', { dishId: item.id })}
    />
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fafafa' }}>
      <Header title="Party Menu" />
      <TabBar
        tabs={MEAL_TABS}
        active={activeTab}
        counts={countsPerTab}
        onChange={setActiveTab}
      />
      <SearchBar value={query} onChangeText={setQuery} />
      <FilterPills value={filter} onChange={setFilter} />

      <FlatList
        data={filtered}
        keyExtractor={(it) => String(it.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 8 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No dishes match your filters.</Text>
          </View>
        }
      />

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          Selected: {selectedIds.size}
        </Text>
        <Button title="Continue" onPress={() => { /* no navigation needed */ }} />
      </View>
    </SafeAreaView>
  );
}

function toTitle(mealTypeUpper) {
  switch (mealTypeUpper) {
    case 'STARTER': return 'Starter';
    case 'MAIN COURSE': return 'Main Course';
    case 'DESSERT': return 'Dessert';
    case 'SIDES': return 'Sides';
    default: return mealTypeUpper;
  }
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', paddingVertical: 40 },
  emptyText: { color: '#888' },
  summaryBar: {
    paddingHorizontal: 16, paddingVertical: 10,
    borderTopWidth: 1, borderColor: '#eee',
    backgroundColor: '#fff', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between'
  },
  summaryText: { fontWeight: '800', fontSize: 16, color: '#222' }
});
