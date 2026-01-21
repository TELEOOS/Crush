import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { User, Gender } from './shared/types';
import Button from './shared/components/Button';

// Main application component
const App = () => {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const user: User = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 28,
    gender: 'male' as Gender,
    avatarUrl: 'https://example.com/avatar.jpg',
    bio: 'Hello! I am John.',
  };

  const handlePress = () => {
    setCount(count + 1);
  };

  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="gainsboro" />
      <Text style={styles.title}>Crush Alert 🚀</Text>
      <Text>
        Utilisateur : {user.name}, {user.age} ans
      </Text>

      <View style={styles.buttonContainer}>
        <Button
          title={`Compteur: ${count}`}
          onPress={handlePress}
          variant="primary"
        />

        <Button
          title="Secondaire"
          onPress={() => console.log('Secondary')}
          variant="secondary"
        />

        <Button title="Désactivé" onPress={() => {}} disabled={true} />

        <Button
          title={loading ? 'Chargement...' : 'Simuler chargement'}
          onPress={simulateLoading}
          loading={loading}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 30,
    width: '100%',
    alignItems: 'center',
    gap: 15, // Espacement entre les boutons
  },
});

export default App;
