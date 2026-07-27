import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colores, espaciado, tipografia } from '@/theme';

export function BotonVolver() {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Volver"
      onPress={() => router.back()}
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
