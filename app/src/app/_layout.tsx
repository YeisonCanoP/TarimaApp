import { Syne_700Bold, Syne_800ExtraBold, useFonts } from '@expo-google-fonts/syne';
import { Stack } from 'expo-router';
import Head from 'expo-router/head';
import { StatusBar } from 'expo-status-bar';

import { PantallaCargando } from '@/components/PantallaCargando';
import { SesionProvider } from '@/context/sesion';
import { colores } from '@/theme';

export default function LayoutRaiz() {
  const [fuentesListas] = useFonts({ Syne_700Bold, Syne_800ExtraBold });

  if (!fuentesListas) return <PantallaCargando />;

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
