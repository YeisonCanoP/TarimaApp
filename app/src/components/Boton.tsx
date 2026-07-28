import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colores, gradientes, radios, sombraGlow, tipografia } from '@/theme';

interface Props {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario';
  cargando?: boolean;
  deshabilitado?: boolean;
  style?: ViewStyle;
}

export function Boton({ titulo, onPress, variante = 'primario', cargando, deshabilitado, style }: Props) {
  const esPrimario = variante === 'primario';
  const inactivo = !!cargando || !!deshabilitado;

  const contenido = cargando ? (
    <ActivityIndicator color={esPrimario ? colores.texto : colores.primario} />
  ) : (
    <Text
      style={[
        tipografia.boton,
        esPrimario && { color: '#2A1503' },
        !esPrimario && { color: colores.crema },
        deshabilitado && { color: colores.textoSuave },
      ]}>
      {titulo}
    </Text>
  );

  if (esPrimario && !deshabilitado) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: inactivo, busy: !!cargando }}
        onPress={onPress}
        disabled={inactivo}
        style={({ pressed }) => [sombraGlow, pressed && { transform: [{ scale: 0.98 }] }, style]}>
        <LinearGradient
          colors={gradientes.marca}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={estilos.base}>
          {contenido}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: !!cargando }}
      onPress={onPress}
      disabled={inactivo}
      style={({ pressed }) => [style, pressed && !inactivo && { opacity: 0.85 }]}>
      <View
        style={[
          estilos.base,
          estilos.secundario,
          deshabilitado && !cargando && estilos.deshabilitado,
        ]}>
        {contenido}
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    borderRadius: radios.pastilla,
    minHeight: 52,
    paddingVertical: 15,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secundario: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colores.crema,
  },
  deshabilitado: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
  },
});
