// app/index.tsx

import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import Colors from '../constants/Colors'; // Importando nossas cores
import CustomButton from '../components/CustomButton'; // Importando nosso botão

export default function LoginScreen() {
  const [password, setPassword] = useState('');
  const router = useRouter();
  const ADMIN_PASSWORD = '1234';

  const handleAdminLogin = () => {
    if (password === ADMIN_PASSWORD) {
      router.push('/admin');
    } else {
      Alert.alert('Acesso Negado', 'Senha incorreta.');
    }
    setPassword('');
  };

  const handleClientEnter = () => {
    router.push('/vitrine');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <Text style={styles.title}>TechMarket Kiosk</Text>
        <Text style={styles.subtitle}>Sua loja de tecnologia</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Acesso Rápido</Text>
          <CustomButton title="Ver Catálogo de Produtos" onPress={handleClientEnter} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Área Administrativa</Text>
          <TextInput
            style={styles.input}
            placeholder="Senha de gerente"
            placeholderTextColor={Colors.secondary}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <CustomButton title="Acessar Gerenciamento" onPress={handleAdminLogin} color="secondary" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.secondary,
    textAlign: 'center',
    marginBottom: 40,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
    color: Colors.black,
  },
  input: {
    height: 50,
    borderColor: Colors.lightGray,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
});