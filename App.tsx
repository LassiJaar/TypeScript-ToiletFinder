import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  Keyboard
} from 'react-native';

import { Restroom, FilterOptions } from './src/types/restroom';
import { fetchRestroomsByQuery } from './src/services/restroomApi';
import { SearchBar } from './src/components/SearchBar';
import { FilterPanel } from './src/components/FilterPanel';
import { RestroomCard } from './src/components/RestroomCard';

export default function App(): React.JSX.Element {
  const [restrooms, setRestrooms] = useState<Restroom[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentLocationName, setCurrentLocationName] = useState<string>('Helsinki');

  const [filters, setFilters] = useState<FilterOptions>({
    onlyAccessible: false,
    onlyUnisex: false,
    onlyChangingTable: false
  });

  useEffect(() => {
    executeSearch('Helsinki');
  }, []);

  const executeSearch = async (queryToSearch: string): Promise<void> => {
    if (!queryToSearch.trim()) return;
    Keyboard.dismiss();
    setLoading(true);
    setErrorMsg(null);

    try {
      const data = await fetchRestroomsByQuery(queryToSearch.trim());
      setCurrentLocationName(queryToSearch.trim());
      setRestrooms(data);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Search failed.');
    } finally {
      setLoading(false);
    }
  };

  const toggleFilter = (key: keyof FilterOptions): void => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredRestrooms: Restroom[] = restrooms
    .filter((item) => !filters.onlyAccessible || item.accessible)
    .filter((item) => !filters.onlyUnisex || item.unisex)
    .filter((item) => !filters.onlyChangingTable || item.changing_table);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Toilet Finder ({currentLocationName})</Text>

      <SearchBar
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        onSearchSubmit={() => executeSearch(searchQuery)}
      />

      <FilterPanel filters={filters} onToggleFilter={toggleFilter} />

      {errorMsg && <Text style={styles.warning}>{errorMsg}</Text>}

      {loading ? (
        <ActivityIndicator size="large" color="#0066cc" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filteredRestrooms}
          keyExtractor={(item: Restroom) => item.id.toString()}
          renderItem={({ item }) => <RestroomCard restroom={item} />}
          ListEmptyComponent={
            <Text style={styles.empty}>No toilets matching the query were found.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    padding: 16
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 24
  },
  warning: {
    color: '#b45309',
    backgroundColor: '#fef3c7',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666'
  }
});