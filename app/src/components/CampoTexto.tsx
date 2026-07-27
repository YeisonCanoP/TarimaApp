import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colores, espaciado, radios, tipografia } from '@/theme';

interface Props extends TextInputProps {
  etiqueta: string;
  error?: string;
}

export function CampoTexto({ etiqueta, error, ...props }: Props) {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        placeholderTextColor={colores.textoSuave}
        style={[estilos.campo, !!error && { borderColor: colores.error }]}
        {...props}
      />
      {!!error && <Text style={estilos.error}>{error}</Text>}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.xs,
  },
  etiqueta: {
    ...tipografia.secundario,
    color: colores.crema,
  },
  campo: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radios.m,
    paddingHorizontal: espaciado.m,
    paddingVertical: 12,
    ...tipografia.cuerpo,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
  },
});
