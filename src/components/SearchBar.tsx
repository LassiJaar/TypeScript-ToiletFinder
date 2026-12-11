import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle
} from 'react-native';

export interface SearchBarProps {
  searchQuery: string;
  onChangeSearchQuery: (text: string) => void;
  onSearchSubmit: () => void;
}

interface SearchBarStyles {
  searchContainer: ViewStyle;
  input: TextStyle;
  searchButton: ViewStyle;
  buttonText: TextStyle;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onChangeSearchQuery,
  onSearchSubmit
}: SearchBarProps): React.JSX.Element => {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.input}
        placeholder="Search city"
        returnKeyType="search"
        value={searchQuery}
        onChangeText={onChangeSearchQuery}
        onSubmitEditing={onSearchSubmit}
      />
      <TouchableOpacity style={styles.searchButton} onPress={onSearchSubmit}>
        <Text style={styles.buttonText}>Find</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create<SearchBarStyles>({
  searchContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  searchButton: {
    backgroundColor: '#0066cc',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 8
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});