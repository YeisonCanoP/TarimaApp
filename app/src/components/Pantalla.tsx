import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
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

  return (
    <SafeAreaView style={estilos.pantalla} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={estilos.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={estilos.contenidoScroll}
          keyboardShouldPersistTaps="handled"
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
    gap: espaciado.l,
  },
});
