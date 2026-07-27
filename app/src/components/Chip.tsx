import { Pressable, StyleSheet, Text } from 'react-native';

import { colores, espaciado, radios, tipografia } from '@/theme';

interface Props {
  texto: string;
  activo?: boolean;
  onPress?: () => void;
}

export function Chip({ texto, activo, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!activo }}
      onPress={onPress}
      disabled={!onPress}
      hitSlop={4}
      style={[estilos.chip, activo && estilos.activo]}>
      <Text style={[estilos.texto, activo && estilos.textoActivo]}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  chip: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radios.pastilla,
    paddingHorizontal: espaciado.m,
    minHeight: 42,
    justifyContent: 'center',
  },
  activo: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },
  texto: {
    ...tipografia.secundario,
    fontSize: 15,
  },
  textoActivo: {
    color: colores.texto,
    fontWeight: '600',
  },
});
