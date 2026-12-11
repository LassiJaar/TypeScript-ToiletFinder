import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { Restroom } from '../types/restroom';

interface RestroomCardProps {
  restroom: Restroom;
}

export const RestroomCard: React.FC<RestroomCardProps> = ({ restroom }) => {
  const openInMaps = (lat: number, lng: number): void => {
    const baseUrl = 'https://google.com';
    const path = '/maps/search/';
    const url = `${baseUrl}${path}?api=1&query=${lat},${lng}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{restroom.name}</Text>
      <Text style={styles.address}>
        {restroom.street}, {restroom.city}
      </Text>

      <View style={styles.badges}>
        {restroom.accessible && <Text style={styles.badge}>♿ Accessible</Text>}
        {restroom.unisex && <Text style={styles.badge}>🚻 Unisex</Text>}
        {restroom.changing_table && <Text style={styles.badge}>👶 Changing table</Text>}
      </View>

      {restroom.directions ? <Text style={styles.notes}>Guide: {restroom.directions}</Text> : null}
      {restroom.comment ? <Text style={styles.notes}>Info: {restroom.comment}</Text> : null}

      <TouchableOpacity
        style={styles.button}
        onPress={() => openInMaps(restroom.latitude, restroom.longitude)}
      >
        <Text style={styles.buttonText}>Open in map</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  address: {
    color: '#555',
    marginBottom: 8
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8
  },
  badge: {
    backgroundColor: '#e0f2fe',
    color: '#0369a1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12
  },
  notes: {
    fontSize: 13,
    color: '#444',
    fontStyle: 'italic',
    marginBottom: 4
  },
  button: {
    backgroundColor: '#0066cc',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});