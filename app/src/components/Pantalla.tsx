import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react';
import { Dimensions, Platform, ScrollView, StyleSheet, View, type TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAlturaTeclado } from '@/hooks/useAlturaTeclado';
import { colores, espaciado } from '@/theme';

interface ContextoPantalla {
  /** Desplaza la pantalla para que el campo enfocado quede sobre el teclado */
  asegurarVisible: (campo: TextInput | View) => void;
}

const Contexto = createContext<ContextoPantalla>({ asegurarVisible: () => {} });

export const usePantalla = () => useContext(Contexto);

interface Props {
  children: ReactNode;
  /** true para formularios largos: envuelve en scroll y maneja el teclado */
  scroll?: boolean;
}

/** Contenedor base de toda pantalla: fondo de marca, safe areas y teclado. */
export function Pantalla({ children, scroll }: Props) {
  const alturaTeclado = useAlturaTeclado();
  const alturaTecladoRef = useRef(0);
  alturaTecladoRef.current = alturaTeclado;

  const scrollRef = useRef<ScrollView>(null);
  const desplazamiento = useRef(0);

  const asegurarVisible = useCallback((campo: TextInput | View) => {
    // Se espera a que el teclado termine de abrir para medir con su altura real
    setTimeout(
      () => {
        campo.measureInWindow((_x, y, _ancho, alto) => {
          const alturaVentana = Dimensions.get('window').height;
          const limite = alturaVentana - alturaTecladoRef.current - espaciado.xl;
          const fondoDelCampo = y + alto;
          if (fondoDelCampo > limite) {
            scrollRef.current?.scrollTo({
              y: desplazamiento.current + (fondoDelCampo - limite),
              animated: true,
            });
          }
        });
      },
      Platform.OS === 'android' ? 150 : 80
    );
  }, []);

  if (!scroll) {
    return (
      <Contexto.Provider value={{ asegurarVisible }}>
        <SafeAreaView style={estilos.pantalla} edges={['top', 'bottom']}>
          <View style={estilos.contenido}>{children}</View>
        </SafeAreaView>
      </Contexto.Provider>
    );
  }

  return (
    <Contexto.Provider value={{ asegurarVisible }}>
      <SafeAreaView style={estilos.pantalla} edges={alturaTeclado > 0 ? ['top'] : ['top', 'bottom']}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            estilos.contenidoScroll,
            // Espacio extra igual al teclado: el último campo nunca queda debajo
            { paddingBottom: espaciado.xxl + alturaTeclado },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => {
            desplazamiento.current = e.nativeEvent.contentOffset.y;
          }}>
          {children}
        </ScrollView>
      </SafeAreaView>
    </Contexto.Provider>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
    // Recorta los elementos decorativos (glows, ecualizador) para que no
    // generen desplazamiento horizontal
    overflow: 'hidden',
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
