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
  const inactivo = !!cargando || !!deshabilitado;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: !!cargando }}
      onPress={onPress}
      disabled={inactivo}
      style={({ pressed }) => [
        estilos.base,
        esPrimario ? estilos.primario : estilos.secundario,
        pressed && !inactivo && { backgroundColor: esPrimario ? colores.primarioClaro : colores.superficie },
        deshabilitado && !cargando && estilos.deshabilitado,
        style,
      ]}>
      {cargando ? (
        <ActivityIndicator color={esPrimario ? colores.texto : colores.primario} />
      ) : (
        <Text
          style={[
            tipografia.boton,
            !esPrimario && { color: colores.crema },
            deshabilitado && { color: colores.textoSuave },
          ]}>
          {titulo}
        </Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    borderRadius: radios.pastilla,
    minHeight: 50,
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
  deshabilitado: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
  },
});
