import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { SesionProvider } from '@/context/sesion';
import { colores } from '@/theme';

export default function LayoutRaiz() {
  return (
    <SesionProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colores.fondo },
        }}
      />
    </SesionProvider>
  );
}
