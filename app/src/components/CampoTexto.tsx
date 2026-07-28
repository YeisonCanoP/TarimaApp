import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { usePantalla } from '@/components/Pantalla';
import { colores, espaciado, radios, tipografia } from '@/theme';

interface Props extends TextInputProps {
  etiqueta: string;
  error?: string;
}

export function CampoTexto({ etiqueta, error, onFocus, onBlur, multiline, ...props }: Props) {
  const [enfocado, setEnfocado] = useState(false);
  const referencia = useRef<TextInput>(null);
  const { asegurarVisible } = usePantalla();

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        ref={referencia}
        accessibilityLabel={etiqueta}
        placeholderTextColor={colores.textoSuave}
        multiline={multiline}
        // En campos de una línea la tecla del teclado cierra en vez de no hacer nada
        returnKeyType={multiline ? undefined : 'done'}
        onFocus={(e) => {
          setEnfocado(true);
          // Sube la pantalla si el teclado fuera a tapar este campo
          if (referencia.current) asegurarVisible(referencia.current);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setEnfocado(false);
          onBlur?.(e);
        }}
        style={[
          estilos.campo,
          multiline && estilos.multilinea,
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
    minHeight: 50,
    ...tipografia.cuerpo,
  },
  multilinea: {
    minHeight: 96,
    paddingTop: 12,
    textAlignVertical: 'top',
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
