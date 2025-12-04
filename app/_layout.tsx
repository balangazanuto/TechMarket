// app/_layout.tsx

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // Stack é o tipo de navegação onde uma tela fica em cima da outra
    <Stack>
      {/* Aqui declaramos cada uma de nossas telas */}
      <Stack.Screen name="index" options={{ title: 'TechMarket Kiosk - Acesso' }} />
      <Stack.Screen name="vitrine" options={{ title: 'Vitrine de Produtos' }} />
      <Stack.Screen name="admin" options={{ title: 'Gerenciamento de Estoque' }} />
    </Stack>
  );
}