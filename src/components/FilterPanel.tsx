import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { FilterOptions } from '../types/restroom';

interface FilterPanelProps {
  filters: FilterOptions;
  onToggleFilter: (key: keyof FilterOptions) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onToggleFilter }) => {
  return (
    <View style={styles.filterContainer}>
      <View style={styles.switchRow}>
        <Text>Accessible</Text>
        <Switch
          value={filters.onlyAccessible}
          onValueChange={() => onToggleFilter('onlyAccessible')}
        />
      </View>
      <View style={styles.switchRow}>
        <Text>Unisex</Text>
        <Switch
          value={filters.onlyUnisex}
          onValueChange={() => onToggleFilter('onlyUnisex')}
        />
      </View>
      <View style={styles.switchRow}>
        <Text>Changing table</Text>
        <Switch
          value={filters.onlyChangingTable}
          onValueChange={() => onToggleFilter('onlyChangingTable')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  filterContainer: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 2
  }
});