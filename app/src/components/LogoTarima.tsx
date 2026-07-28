import { StyleSheet, Text, View } from 'react-native';

import { colores, fuentes } from '@/theme';

interface Props {
  /** 'marca' = solo las barras; 'completo' = barras + nombre */
  variante?: 'marca' | 'completo';
  escala?: number;
}

/** Marca de Tarima: barras de ecualizador con la paleta Sunset. */
export function LogoTarima({ variante = 'completo', escala = 1 }: Props) {
  const barras = [
    { alto: 22, color: colores.primario },
    { alto: 40, color: colores.primarioClaro },
    { alto: 30, color: colores.acento },
    { alto: 14, color: colores.crema },
  ];

  return (
    <View style={estilos.fila}>
      <View style={[estilos.barras, { gap: 5 * escala }]}>
        {barras.map((b, i) => (
          <View
            key={i}
            style={{
              width: 7 * escala,
              height: b.alto * escala,
              borderRadius: 4 * escala,
              backgroundColor: b.color,
            }}
          />
        ))}
      </View>
      {variante === 'completo' && (
        <Text style={[estilos.nombre, { fontSize: 30 * escala }]}>
          Tarima<Text style={{ color: colores.acento }}>.</Text>
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  barras: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  nombre: {
    fontFamily: fuentes.display,
    color: colores.texto,
    letterSpacing: -0.5,
  },
});
