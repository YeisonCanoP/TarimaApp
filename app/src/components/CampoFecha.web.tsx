import { StyleSheet, Text, View } from 'react-native';

import { colores, espaciado, radios, tipografia } from '@/theme';
import type { PropsCampoFecha } from './CampoFecha.tipos';

const aISO = (fecha: Date) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(
    fecha.getDate()
  ).padStart(2, '0')}`;

/** Versión web: el calendario nativo del navegador (el picker de RN no existe aquí). */
export function CampoFecha({ etiqueta, value, onChange, minima }: PropsCampoFecha) {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <input
        type="date"
        aria-label={etiqueta}
        value={value}
        min={aISO(minima ?? new Date())}
        onChange={(e) => onChange(e.target.value)}
        style={{
          backgroundColor: colores.superficie,
          border: `1.5px solid ${colores.borde}`,
          borderRadius: radios.m,
          padding: 13,
          color: colores.texto,
          fontSize: 16,
          colorScheme: 'dark',
        }}
      />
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
});
