import { StyleSheet, View } from 'react-native';

import { colores } from '@/theme';

const COLORES_BARRAS = [colores.primario, colores.primarioClaro, colores.acento, colores.crema];
// Alturas fijas (no aleatorias) para que el fondo sea estable entre renders
const ALTURAS = [42, 96, 64, 150, 84, 190, 122, 236, 96, 170, 64, 130, 88, 52];

/** Textura de marca: ecualizador tenue anclado al pie de la pantalla. */
export function EcualizadorFondo() {
  return (
    <View pointerEvents="none" style={estilos.contenedor}>
      {ALTURAS.map((alto, i) => (
        <View
          key={i}
          style={[
            estilos.barra,
            { height: alto, backgroundColor: COLORES_BARRAS[i % COLORES_BARRAS.length] },
          ]}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    opacity: 0.1,
  },
  barra: {
    flex: 1,
    marginHorizontal: 3,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
});
