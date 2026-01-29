import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import UserCard from '../components/UserCard';
import { DiscoveryUser } from '../../../shared/types';
import { SafeAreaView } from 'react-native-safe-area-context';
// Données mockées pour tester
const mockUsers: DiscoveryUser[] = [
  {
    id: '1',
    name: 'Sophie',
    email: 'sophie@example.com',
    age: 28,
    gender: 'female',
    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    bio: 'Passionnée de voyages et de photographie',
    compatibilityScore: 92,
    alreadyCrushed: false,
    distance: 2.3,
  },
  {
    id: '2',
    name: 'Thomas',
    email: 'thomas@example.com',
    age: 31,
    gender: 'male',
    avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    bio: 'Développeur et amateur de randonnée',
    compatibilityScore: 78,
    alreadyCrushed: true,
    distance: 5.7,
  },
  {
    id: '3',
    name: 'Emma',
    email: 'emma@example.com',
    age: 25,
    gender: 'female',
    avatarUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
    bio: 'Étudiante en architecture',
    compatibilityScore: 85,
    alreadyCrushed: false,
    distance: 1.2,
  },
  {
    id: '4',
    name: 'Lucas',
    email: 'lucas@example.com',
    age: 29,
    gender: 'male',
    avatarUrl: 'https://randomuser.me/api/portraits/men/65.jpg',
    bio: 'Chef cuisinier passionné',
    compatibilityScore: 65,
    alreadyCrushed: false,
    distance: 8.9,
  },
  {
    id: '5',
    name: 'Guindo',
    email: 'guindo@example.com',
    age: 26,
    gender: 'male',
    avatarUrl: 'https://randomuser.me/api/portraits/men/75.jpg',
    bio: 'Developpeur informatique',
    compatibilityScore: 80,
    alreadyCrushed: true,
    distance: 85,
  },
  {
    id: '6',
    name: 'Van',
    email: 'van@example.com',
    age: 49,
    gender: 'male',
    avatarUrl: 'https://randomuser.me/api/portraits/men/95.jpg',
    bio: 'Professeur de mathématiques',
    compatibilityScore: 33,
    alreadyCrushed: false,
    distance: 4,
  },
];

const DiscoveryScreen = () => {
  const [users, setUsers] = useState<DiscoveryUser[]>(mockUsers);
  const [refreshing, setRefreshing] = useState(false);

  // Gestion du refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulation d'un appel API
    setTimeout(() => {
      setRefreshing(false);
      console.log('Liste rafraîchie');
    }, 1500);
  }, []);

  // Gestion du clic sur un utilisateur
  const handleUserPress = useCallback((userId: string) => {
    console.log('Voir profil de:', userId);
    // Navigation vers le profil détaillé
  }, []);

  // Gestion du bouton crush
  const handleCrushPress = useCallback((userId: string) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId
          ? { ...user, alreadyCrushed: !user.alreadyCrushed }
          : user,
      ),
    );
    console.log('Crush envoyé à:', userId);
  }, []);

  // Rendu d'un item
  const renderItem = useCallback(
    ({ item }: { item: DiscoveryUser }) => (
      <UserCard
        user={item}
        onPress={handleUserPress}
        onPressCrush={handleCrushPress}
        showDistance={true}
      />
    ),
    [handleUserPress, handleCrushPress],
  );

  // En-tête de la liste
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Découvrir des personnes</Text>
      <Text style={styles.subtitle}>{users.length} personnes à proximité</Text>
    </View>
  );
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={users}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FF4757"
          />
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  separator: {
    height: 8,
  },
});

export default DiscoveryScreen;
