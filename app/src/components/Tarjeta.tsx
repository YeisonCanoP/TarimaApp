import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

import { colores, espaciado, radios } from '@/theme';

interface Props {
  children: ReactNode;
  onPress?: () => void;
  seleccionada?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Tarjeta({ children, onPress, seleccionada, style }: Props) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { selected: !!seleccionada } : undefined}
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        estilos.tarjeta,
        seleccionada && estilos.seleccionada,
        pressed && onPress ? { opacity: 0.85 } : null,
        style,
      ]}>
      {children}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radios.l,
    padding: espaciado.m,
  },
  seleccionada: {
    borderColor: colores.primario,
    borderWidth: 2,
  },
});
