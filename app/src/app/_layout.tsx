import { Stack } from 'expo-router';
import Head from 'expo-router/head';
import { StatusBar } from 'expo-status-bar';

import { SesionProvider } from '@/context/sesion';
import { colores } from '@/theme';

export default function LayoutRaiz() {
  return (
    <SesionProvider>
      <Head>
        <title>Tarima</title>
      </Head>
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
