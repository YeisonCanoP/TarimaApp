import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colores, espaciado, tipografia } from '@/theme';

export function BotonVolver() {
  const router = useRouter();

  // Si se abrió la pantalla directamente (enlace o recarga) no hay historial:
  // en ese caso se vuelve al inicio en lugar de dejar el botón sin efecto.
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/(main)'));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Volver"
      onPress={volver}
      hitSlop={8}
      style={estilos.boton}>
      <Ionicons name="chevron-back" size={22} color={colores.crema} />
      <Text style={estilos.texto}>Volver</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: espaciado.xs,
    minHeight: 44,
    paddingRight: espaciado.m,
  },
  texto: {
    ...tipografia.cuerpo,
    color: colores.crema,
  },
});
