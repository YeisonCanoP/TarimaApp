import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colores, espaciado, radios, tipografia } from '@/theme';
import { formatearFecha } from '@/utils/formato';
import type { PropsCampoFecha } from './CampoFecha.tipos';

const aISO = (fecha: Date) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(
    fecha.getDate()
  ).padStart(2, '0')}`;

/** Selector de fecha nativo: abre el calendario del sistema. (En web se usa CampoFecha.web.tsx) */
export function CampoFecha({ etiqueta, value, onChange, minima }: PropsCampoFecha) {
  const [abierto, setAbierto] = useState(false);
  const hoy = new Date();
  const seleccionada = value ? new Date(`${value}T12:00:00`) : hoy;

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={etiqueta}
        onPress={() => setAbierto(true)}
        style={estilos.campo}>
        <Text style={value ? tipografia.cuerpo : estilos.placeholder}>
          {value ? formatearFecha(value) : 'Elige la fecha'}
        </Text>
        <Ionicons name="calendar-outline" size={18} color={colores.acento} />
      </Pressable>

      {abierto && (
        <DateTimePicker
          value={seleccionada}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={minima ?? hoy}
          onChange={(_evento, fecha) => {
            setAbierto(Platform.OS === 'ios');
            if (fecha) onChange(aISO(fecha));
          }}
        />
      )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colores.superficie,
    borderWidth: 1.5,
    borderColor: colores.borde,
    borderRadius: radios.m,
    paddingHorizontal: espaciado.m,
    minHeight: 50,
  },
  placeholder: {
    ...tipografia.cuerpo,
    color: colores.textoSuave,
  },
});
