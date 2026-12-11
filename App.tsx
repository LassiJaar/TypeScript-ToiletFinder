import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  Keyboard,
  ViewStyle,
  TextStyle,
  ListRenderItemInfo
} from 'react-native';
import { Restroom, FilterOptions } from './src/types/restroom';
import { fetchRestroomsByQuery } from './src/services/restroomApi';
import { SearchBar } from './src/components/SearchBar';
import { FilterPanel } from './src/components/FilterPanel';
import { RestroomCard } from './src/components/RestroomCard';

interface AppStyles {
  container: ViewStyle;
  header: TextStyle;
  warning: TextStyle;
  empty: TextStyle;
  loaderContainer: ViewStyle;
}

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

  const executeSearch = async (queryToSearch: string): Promise<void> => {
    const trimmedQuery: string = queryToSearch.trim();
    if (!trimmedQuery) return;

    Keyboard.dismiss();
    setLoading(true);
    setErrorMsg(null);

    try {
      const data: Restroom[] = await fetchRestroomsByQuery(trimmedQuery);
      setCurrentLocationName(trimmedQuery);
      setRestrooms(data);
    } catch (error: unknown) {
      setErrorMsg(error instanceof Error ? error.message : 'Search failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect((): void => {
    void executeSearch('Helsinki');
  }, []);

  const toggleFilter = (key: keyof FilterOptions): void => {
    setFilters((prev: FilterOptions): FilterOptions => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const filteredRestrooms: Restroom[] = useMemo((): Restroom[] => {
    return restrooms
      .filter((item: Restroom): boolean => !filters.onlyAccessible || item.accessible)
      .filter((item: Restroom): boolean => !filters.onlyUnisex || item.unisex)
      .filter((item: Restroom): boolean => !filters.onlyChangingTable || item.changing_table);
  }, [restrooms, filters]);

  const renderRestroomItem = ({ item }: ListRenderItemInfo<Restroom>): React.JSX.Element => (
    <RestroomCard restroom={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Toilet Finder</Text>
      <SearchBar
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        onSearchSubmit={(): void => {
          void executeSearch(searchQuery);
        }}
      />
      <FilterPanel filters={filters} onToggleFilter={toggleFilter} />
      {errorMsg ? <Text style={styles.warning}>{errorMsg}</Text> : null}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
          <Text style={styles.empty}>This might take a while.</Text>
        </View>
      ) : (
        <FlatList<Restroom>
          data={filteredRestrooms}
          keyExtractor={(item: Restroom): string => item.id.toString()}
          renderItem={renderRestroomItem}
          ListEmptyComponent={
            <View style={styles.loaderContainer}>
              <Text style={styles.empty}>No toilets matching the query were found.</Text>
              <Text style={styles.empty}>These have worked so far: Oulu, Helsinki, Ottawa, Vaasa, etc.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create<AppStyles>({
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
  },
  loaderContainer: {
  marginTop: 20,
  alignItems: 'center'
  }
});