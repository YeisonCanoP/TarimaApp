import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colores, espaciado, gradientes, radios, tipografia } from '@/theme';

interface Props {
  texto: string;
  activo?: boolean;
  onPress?: () => void;
}

export function Chip({ texto, activo, onPress }: Props) {
  const etiqueta = (
    <Text style={[estilos.texto, activo && estilos.textoActivo]}>{texto}</Text>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!activo }}
      onPress={onPress}
      disabled={!onPress}
      hitSlop={4}>
      {activo ? (
        <LinearGradient
          colors={gradientes.marca}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={estilos.chip}>
          {etiqueta}
        </LinearGradient>
      ) : (
        <View style={[estilos.chip, estilos.inactivo]}>{etiqueta}</View>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  chip: {
    borderRadius: radios.pastilla,
    paddingHorizontal: espaciado.m,
    minHeight: 42,
    justifyContent: 'center',
  },
  inactivo: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
  },
  texto: {
    ...tipografia.secundario,
    fontSize: 15,
  },
  textoActivo: {
    color: '#2A1503',
    fontWeight: '700',
  },
});
