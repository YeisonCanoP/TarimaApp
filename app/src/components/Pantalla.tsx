import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colores, espaciado } from '@/theme';

interface Props {
  children: ReactNode;
  /** true para formularios largos: envuelve en scroll + manejo de teclado */
  scroll?: boolean;
}

/** Contenedor base de toda pantalla: fondo de marca + safe areas (notch, status bar). */
export function Pantalla({ children, scroll }: Props) {
  if (!scroll) {
    return (
      <SafeAreaView style={estilos.pantalla} edges={['top', 'bottom']}>
        <View style={estilos.contenido}>{children}</View>
      </SafeAreaView>
    );
  }

  // behavior="padding" también en Android: con edge-to-edge (SDK 54+) el
  // adjustResize nativo no funciona y sin esto el teclado tapa el formulario.
  return (
    <SafeAreaView style={estilos.pantalla} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={estilos.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={estilos.contenidoScroll}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  flex: {
    flex: 1,
  },
  contenido: {
    flex: 1,
    padding: espaciado.l,
  },
  contenidoScroll: {
    flexGrow: 1,
    padding: espaciado.l,
    paddingBottom: espaciado.xxl,
    gap: espaciado.l,
  },
});
