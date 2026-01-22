import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { DiscoveryUser } from '../../../shared/types';
import {
  IconHeart,
  IconHeartOff,
  IconMapPin,
} from '@tabler/icons-react-native';

interface UserCardProps {
  user: DiscoveryUser;
  onPress: (userId: string) => void;
  onPressCrush: (userId: string) => void;
  showDistance?: boolean;
}

const UserCard = ({
  user,
  onPress,
  onPressCrush,
  showDistance = true,
}: UserCardProps) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(user.id)}
      activeOpacity={0.7}
    >
      {/* Avatar */}
      <Image
        source={{
          uri: user.avatarUrl || 'https://via.placeholder.com/100',
        }}
        style={styles.avatar}
      />

      {/* Infos utilisateur */}
      <View style={styles.infoContainer}>
        <Text style={styles.name}>
          {user.name}, {user.age}
        </Text>

        {showDistance && user.distance && (
          <Text style={styles.distance}>
            <IconMapPin size={12} color="#666" />
            {user.distance.toFixed(1)} km
          </Text>
        )}

        <View style={styles.compatibilityContainer}>
          <Text style={styles.compatibilityLabel}>Compatibilité: </Text>
          <Text
            style={[
              styles.compatibilityValue,
              { color: getCompatibilityColor(user.compatibilityScore) },
            ]}
          >
            {user.compatibilityScore}%
          </Text>
        </View>
      </View>

      {/* Bouton Crush */}
      <TouchableOpacity
        style={[
          styles.crushButton,
          user.alreadyCrushed && styles.crushButtonActive,
        ]}
        onPress={() => onPressCrush(user.id)}
        activeOpacity={0.6}
      >
        {user.alreadyCrushed ? (
          <IconHeart size={24} color="#FF4757" />
        ) : (
          <IconHeartOff size={24} color="#999" />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

// Fonction utilitaire pour la couleur du score
const getCompatibilityColor = (score: number): string => {
  if (score >= 80) return '#4CAF50'; // Vert
  if (score >= 60) return '#FF9800'; // Orange
  return '#F44336'; // Rouge
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  distance: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  compatibilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compatibilityLabel: {
    fontSize: 14,
    color: '#666',
  },
  compatibilityValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  crushButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  crushButtonActive: {
    backgroundColor: '#FFEBEE',
  },
});
export default UserCard;
