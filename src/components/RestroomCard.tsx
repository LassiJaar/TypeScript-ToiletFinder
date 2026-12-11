import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
  Alert,
  ViewStyle,
  TextStyle
} from 'react-native';
import { Restroom, Coordinates } from '../types/restroom';

export interface RestroomCardProps {
  restroom: Restroom;
}

interface RestroomCardStyles {
  card: ViewStyle;
  title: TextStyle;
  address: TextStyle;
  badges: ViewStyle;
  badge: TextStyle;
  notes: TextStyle;
  button: ViewStyle;
  buttonDisabled: ViewStyle;
  buttonText: TextStyle;
}

export const RestroomCard: React.FC<RestroomCardProps> = ({
  restroom
}: RestroomCardProps): React.JSX.Element => {
  const hasValidCoordinates: boolean =
    typeof restroom.latitude === 'number' &&
    typeof restroom.longitude === 'number' &&
    !Number.isNaN(restroom.latitude) &&
    !Number.isNaN(restroom.longitude);

  const openInMaps = async (coords: Coordinates, label: string): Promise<void> => {
    const encodedLabel: string = encodeURIComponent(label || 'Restroom');

    const nativeUrl: string | undefined = Platform.select<string>({
      ios: `maps:0,0?q=${encodedLabel}@${coords.lat},${coords.lng}`,
      android: `geo:0,0?q=${coords.lat},${coords.lng}(${encodedLabel})`
    });

    const webFallbackUrl: string = `https://google.com{coords.lat},${coords.lng}`;

    try {
      if (nativeUrl) {
        const supported: boolean = await Linking.canOpenURL(nativeUrl);
        if (supported) {
          await Linking.openURL(nativeUrl);
          return;
        }
      }

      await Linking.openURL(webFallbackUrl);
    } catch (error: unknown) {
      Alert.alert('Error', 'Unable to open maps application on this device.');
    }
  };

  const addressParts: Array<string | undefined> = [restroom.street, restroom.city];
  const formattedAddress: string = addressParts
    .map((part: string | undefined): string | undefined => part?.trim())
    .filter((part: string | undefined): part is string => Boolean(part))
    .join(', ');

  const handleOpenMapPress = (): void => {
    const coordinates: Coordinates = {
      lat: restroom.latitude,
      lng: restroom.longitude
    };
    void openInMaps(coordinates, restroom.name);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{restroom.name || 'Unnamed Restroom'}</Text>
      {formattedAddress ? <Text style={styles.address}>{formattedAddress}</Text> : null}

      <View style={styles.badges}>
        {restroom.accessible && <Text style={styles.badge}>♿ Accessible</Text>}
        {restroom.unisex && <Text style={styles.badge}>🚻 Unisex</Text>}
        {restroom.changing_table && <Text style={styles.badge}>👶 Changing table</Text>}
      </View>

      {restroom.directions ? <Text style={styles.notes}>Guide: {restroom.directions}</Text> : null}
      {restroom.comment ? <Text style={styles.notes}>Info: {restroom.comment}</Text> : null}

      <TouchableOpacity
        style={[styles.button, !hasValidCoordinates && styles.buttonDisabled]}
        disabled={!hasValidCoordinates}
        onPress={handleOpenMapPress}
      >
        <Text style={styles.buttonText}>
          {hasValidCoordinates ? 'Open in maps' : 'Location unavailable'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create<RestroomCardStyles>({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2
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
  buttonDisabled: {
    backgroundColor: '#9ca3af'
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});