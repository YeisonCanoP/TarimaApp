import { Redirect, Stack } from 'expo-router';

import { useSesion } from '@/context/sesion';
import { colores } from '@/theme';

export default function LayoutMain() {
  const { usuario, cargando } = useSesion();

  if (cargando) return null;
  if (!usuario) return <Redirect href="/(auth)" />;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colores.fondo },
      }}
    />
  );
}
