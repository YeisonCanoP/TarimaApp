import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colores, espaciado, tipografia } from '@/theme';
import type { ResumenCalificacion } from '@/types';

interface EstrellasProps {
  valor: number;
  tamano?: number;
  /** Si se pasa, las estrellas son tocables para calificar */
  onCambiar?: (estrellas: number) => void;
}

export function Estrellas({ valor, tamano = 16, onCambiar }: EstrellasProps) {
  return (
    <View style={estilos.fila}>
      {[1, 2, 3, 4, 5].map((n) => {
        const icono = n <= Math.round(valor) ? 'star' : 'star-outline';
        if (!onCambiar) {
          return <Ionicons key={n} name={icono} size={tamano} color={colores.acento} />;
        }
        return (
          <Pressable
            key={n}
            accessibilityRole="button"
            accessibilityLabel={`${n} estrellas`}
            onPress={() => onCambiar(n)}
            hitSlop={6}>
            <Ionicons name={icono} size={tamano} color={colores.acento} />
          </Pressable>
        );
      })}
    </View>
  );
}

/** Promedio + cantidad, o un texto de "sin calificaciones". */
export function ResumenEstrellas({
  resumen,
  tamano = 14,
}: {
  /** Puede faltar si la sesión guardada es anterior a las calificaciones */
  resumen?: ResumenCalificacion;
  tamano?: number;
}) {
  if (!resumen?.total || resumen.promedio == null) {
    return <Text style={estilos.sinReseñas}>Sin calificaciones</Text>;
  }
  return (
    <View style={estilos.resumen}>
      <Estrellas valor={resumen.promedio} tamano={tamano} />
      <Text style={[estilos.promedio, { fontSize: tamano - 1 }]}>
        {resumen.promedio.toFixed(1)} ({resumen.total})
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    gap: 2,
  },
  resumen: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.xs,
  },
  promedio: {
    ...tipografia.secundario,
    color: colores.acento,
    fontWeight: '700',
  },
  sinReseñas: {
    ...tipografia.secundario,
    fontSize: 13,
    fontStyle: 'italic',
  },
});
