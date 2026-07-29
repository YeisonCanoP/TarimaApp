import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { CampoMoneda } from '@/components/CampoMoneda';
import { useAlturaTeclado } from '@/hooks/useAlturaTeclado';
import { colores, espaciado, radios, tipografia } from '@/theme';
import type { Solicitud } from '@/types';
import { formatearFecha } from '@/utils/formato';

interface Props {
  solicitud: Solicitud;
  enviando?: boolean;
  onCerrar: () => void;
  /** Acepta la solicitud fijando el monto acordado (regla 8) */
  onConfirmar: (monto: string) => void;
}

/**
 * Panel para aceptar una solicitud confirmando el monto.
 *
 * Va anclado al pie de la pantalla y sube con el teclado, para que el campo
 * quede siempre visible mientras se escribe.
 */
export function PanelAceptar({ solicitud, enviando, onCerrar, onConfirmar }: Props) {
  const alturaTeclado = useAlturaTeclado();
  // Arranca con el monto que propuso quien envió la solicitud. El componente se
  // vuelve a montar por cada solicitud (key), así que basta el valor inicial.
  const [monto, setMonto] = useState(() =>
    solicitud.monto != null ? String(Math.round(solicitud.monto)) : ''
  );

  return (
    <View style={estilos.superposicion}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onCerrar}
        accessibilityRole="button"
        accessibilityLabel="Cerrar"
      />

      <View style={[estilos.panel, { paddingBottom: espaciado.xl + alturaTeclado }]}>
        <View style={estilos.asa} />

        <View style={estilos.encabezado}>
          <Text style={estilos.titulo}>¿En cuánto quedaron?</Text>
          <Text style={tipografia.secundario}>
            {solicitud.evento.nombre} · {formatearFecha(solicitud.evento.fecha)}
          </Text>
        </View>

        <CampoMoneda
          etiqueta="Monto acordado (opcional)"
          valor={monto}
          onCambiar={setMonto}
        />
        <Text style={estilos.ayuda}>
          Al aceptar, este es el valor que queda registrado para las dos partes.
        </Text>

        <View style={estilos.acciones}>
          <Boton
            titulo="Aceptar"
            onPress={() => onConfirmar(monto)}
            cargando={enviando}
            style={estilos.boton}
          />
          <Boton
            titulo="Volver"
            variante="secundario"
            onPress={onCerrar}
            deshabilitado={enviando}
            style={estilos.boton}
          />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  superposicion: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  panel: {
    backgroundColor: colores.superficie,
    borderTopLeftRadius: radios.xl,
    borderTopRightRadius: radios.xl,
    paddingHorizontal: espaciado.l,
    paddingTop: espaciado.s,
    gap: espaciado.m,
  },
  asa: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colores.borde,
    alignSelf: 'center',
    marginBottom: espaciado.s,
  },
  encabezado: {
    gap: 2,
  },
  titulo: {
    ...tipografia.subtitulo,
  },
  ayuda: {
    ...tipografia.secundario,
    fontSize: 13,
  },
  acciones: {
    flexDirection: 'row',
    gap: espaciado.s,
    marginTop: espaciado.xs,
  },
  boton: {
    flex: 1,
  },
});
