import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { LogoTarima } from '@/components/LogoTarima';
import { colores, espaciado } from '@/theme';

/** Se muestra mientras se restaura la sesión, para evitar el pantallazo en blanco. */
export function PantallaCargando() {
  return (
    <View style={estilos.pantalla}>
      <LogoTarima variante="marca" escala={1.4} />
      <ActivityIndicator color={colores.primario} />
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaciado.l,
  },
});
