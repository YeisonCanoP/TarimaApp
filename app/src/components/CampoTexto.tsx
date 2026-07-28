import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colores, espaciado, radios, tipografia } from '@/theme';

interface Props extends TextInputProps {
  etiqueta: string;
  error?: string;
}

export function CampoTexto({ etiqueta, error, onFocus, onBlur, ...props }: Props) {
  const [enfocado, setEnfocado] = useState(false);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        accessibilityLabel={etiqueta}
        placeholderTextColor={colores.textoSuave}
        onFocus={(e) => {
          setEnfocado(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setEnfocado(false);
          onBlur?.(e);
        }}
        style={[
          estilos.campo,
          enfocado && estilos.enfocado,
          !!error && { borderColor: colores.error },
        ]}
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
    borderWidth: 1.5,
    borderColor: colores.borde,
    borderRadius: radios.m,
    paddingHorizontal: espaciado.m,
    paddingVertical: 12,
    ...tipografia.cuerpo,
  },
  enfocado: {
    borderColor: colores.primarioClaro,
    backgroundColor: colores.superficieAlta,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
  },
});
