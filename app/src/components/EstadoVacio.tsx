import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { colores, espaciado, radios, tipografia } from '@/theme';

interface Props {
  icono: keyof typeof Ionicons.glyphMap;
  titulo: string;
  texto: string;
  /** Salida para que la pantalla no quede sin nada que hacer */
  accion?: { titulo: string; onPress: () => void };
}

export function EstadoVacio({ icono, titulo, texto, accion }: Props) {
  return (
    <View style={estilos.contenedor}>
      <View style={estilos.icono}>
        <Ionicons name={icono} size={28} color={colores.acento} />
      </View>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.texto}>{texto}</Text>
      {accion && (
        <Boton
          titulo={accion.titulo}
          variante="secundario"
          onPress={accion.onPress}
          style={estilos.boton}
        />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: espaciado.s,
    paddingVertical: espaciado.xl,
    paddingHorizontal: espaciado.l,
  },
  icono: {
    width: 60,
    height: 60,
    borderRadius: radios.pastilla,
    backgroundColor: colores.superficie,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: espaciado.xs,
  },
  titulo: {
    ...tipografia.subtitulo,
    textAlign: 'center',
  },
  texto: {
    ...tipografia.secundario,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 20,
  },
  boton: {
    marginTop: espaciado.m,
    minWidth: 200,
  },
});
