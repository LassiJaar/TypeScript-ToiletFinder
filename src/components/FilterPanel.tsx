import React from 'react';
import { View, Text, Switch, StyleSheet, ViewStyle } from 'react-native';
import { FilterOptions } from '../types/restroom';

export interface FilterPanelProps {
  filters: FilterOptions;
  onToggleFilter: (key: keyof FilterOptions) => void;
}

interface FilterPanelStyles {
  filterContainer: ViewStyle;
  switchRow: ViewStyle;
}

interface FilterItemConfig {
  key: keyof FilterOptions;
  label: string;
}

const FILTER_ITEMS: ReadonlyArray<FilterItemConfig> = [
  { key: 'onlyAccessible', label: 'Accessible' },
  { key: 'onlyUnisex', label: 'Unisex' },
  { key: 'onlyChangingTable', label: 'Changing table' }
];

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onToggleFilter
}: FilterPanelProps): React.JSX.Element => {
  return (
    <View style={styles.filterContainer}>
      {FILTER_ITEMS.map((item: FilterItemConfig): React.JSX.Element => (
        <View key={item.key} style={styles.switchRow}>
          <Text>{item.label}</Text>
          <Switch
            value={filters[item.key]}
            onValueChange={(): void => onToggleFilter(item.key)}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create<FilterPanelStyles>({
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