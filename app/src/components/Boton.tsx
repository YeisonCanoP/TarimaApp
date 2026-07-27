import { ActivityIndicator, Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';

import { colores, radios, tipografia } from '@/theme';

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
  return (
    <Pressable
      onPress={onPress}
      disabled={cargando || deshabilitado}
      style={({ pressed }) => [
        estilos.base,
        esPrimario ? estilos.primario : estilos.secundario,
        pressed && { backgroundColor: esPrimario ? colores.primarioClaro : colores.superficie },
        (cargando || deshabilitado) && { opacity: 0.6 },
        style,
      ]}>
      {cargando ? (
        <ActivityIndicator color={esPrimario ? colores.texto : colores.primario} />
      ) : (
        <Text style={[tipografia.boton, !esPrimario && { color: colores.crema }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    borderRadius: radios.pastilla,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primario: {
    backgroundColor: colores.primario,
  },
  secundario: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colores.crema,
  },
});
