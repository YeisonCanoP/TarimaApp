import { Redirect, Stack } from 'expo-router';

import { PantallaCargando } from '@/components/PantallaCargando';
import { useSesion } from '@/context/sesion';
import { colores } from '@/theme';

export default function LayoutAuth() {
  const { usuario, cargando } = useSesion();

  if (cargando) return <PantallaCargando />;
  if (usuario) return <Redirect href="/(main)" />;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colores.fondo },
      }}
    />
  );
}
