import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { Tarjeta } from '@/components/Tarjeta';
import { colores, espaciado, radios, tipografia } from '@/theme';
import type { AccionSolicitud, EstadoSolicitud, Solicitud } from '@/types';
import { ETIQUETA_ESTADO, formatearCOP, formatearFecha } from '@/utils/formato';

const COLOR_ESTADO: Record<EstadoSolicitud, string> = {
  PENDIENTE: colores.acento,
  ACEPTADA: colores.exito,
  RECHAZADA: colores.error,
  CANCELADA: colores.textoSuave,
  COMPLETADA: colores.crema,
};

interface Props {
  solicitud: Solicitud;
  usuarioId: number;
  respondiendo?: boolean;
  error?: string | null;
  onResponder?: (accion: AccionSolicitud) => void;
  onCalificar?: () => void;
  /** Abre el panel para fijar el monto antes de aceptar (regla 8) */
  onAceptar?: () => void;
  /** Abre el perfil de la contraparte, para revisar su reputación */
  onVerPerfil?: (usuarioId: number) => void;
}

/** Tarjeta de una solicitud: evento, contraparte, estado y acciones disponibles. */
export function TarjetaSolicitud({
  solicitud,
  usuarioId,
  respondiendo,
  error,
  onResponder,
  onCalificar,
  onAceptar,
  onVerPerfil,
}: Props) {
  const [confirmandoCancelar, setConfirmandoCancelar] = useState(false);

  const esReceptor = solicitud.receptor.id === usuarioId;
  const contraparte = esReceptor ? solicitud.emisor : solicitud.receptor;

  const puedeAceptar = esReceptor && solicitud.estado === 'PENDIENTE' && !!onResponder;
  const puedeCerrar = solicitud.estado === 'ACEPTADA' && !!onResponder;
  const puedeCalificar = solicitud.estado === 'COMPLETADA' && solicitud.puede_calificar && !!onCalificar;

  return (
    <Tarjeta>
      <View style={estilos.encabezado}>
        <View style={estilos.tituloGrupo}>
          <Text style={estilos.evento} numberOfLines={1}>
            {solicitud.evento.nombre}
          </Text>
          {onVerPerfil ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Ver el perfil de ${contraparte.nombre}`}
              onPress={() => onVerPerfil(contraparte.id)}
              // Amplía el área táctil a 44px sin ocupar más espacio en la tarjeta
              hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
              style={estilos.contraparte}>
              <Text style={estilos.contraparteNombre}>
                {esReceptor ? 'De' : 'Para'} {contraparte.nombre}
              </Text>
              <Ionicons name="chevron-forward" size={13} color={colores.acento} />
            </Pressable>
          ) : (
            <Text style={tipografia.secundario}>
              {esReceptor ? 'De' : 'Para'} {contraparte.nombre}
            </Text>
          )}
        </View>
        <View style={[estilos.estado, { borderColor: COLOR_ESTADO[solicitud.estado] }]}>
          <Text style={[estilos.estadoTexto, { color: COLOR_ESTADO[solicitud.estado] }]}>
            {ETIQUETA_ESTADO[solicitud.estado]}
          </Text>
        </View>
      </View>

      <View style={estilos.datos}>
        <View style={estilos.dato}>
          <Ionicons name="calendar-outline" size={14} color={colores.textoSuave} />
          <Text style={estilos.datoTexto}>{formatearFecha(solicitud.evento.fecha)}</Text>
        </View>
        <View style={estilos.dato}>
          <Ionicons name="location-outline" size={14} color={colores.textoSuave} />
          <Text style={estilos.datoTexto} numberOfLines={1}>
            {solicitud.evento.lugar}
          </Text>
        </View>
        {solicitud.monto != null && (
          <View style={estilos.dato}>
            <Ionicons name="cash-outline" size={14} color={colores.textoSuave} />
            <Text style={[estilos.datoTexto, { color: colores.acento, fontWeight: '700' }]}>
              {formatearCOP(solicitud.monto)}
            </Text>
          </View>
        )}
      </View>

      {!!solicitud.mensaje && (
        <Text style={estilos.mensaje} numberOfLines={2}>
          “{solicitud.mensaje}”
        </Text>
      )}

      {!!error && <Text style={estilos.error}>{error}</Text>}

      {puedeAceptar && (
        <View style={estilos.acciones}>
          <Boton
            titulo="Aceptar"
            onPress={() => (onAceptar ? onAceptar() : onResponder('ACEPTAR'))}
            cargando={respondiendo}
            style={estilos.botonAccion}
          />
          <Boton
            titulo="Rechazar"
            variante="secundario"
            onPress={() => onResponder('RECHAZAR')}
            deshabilitado={respondiendo}
            style={estilos.botonAccion}
          />
        </View>
      )}

      {puedeCerrar &&
        (confirmandoCancelar ? (
          <View style={estilos.confirmacion}>
            <Text style={estilos.confirmacionTexto}>¿Cancelar este compromiso?</Text>
            <View style={estilos.acciones}>
              <Boton
                titulo="Sí, cancelar"
                onPress={() => {
                  setConfirmandoCancelar(false);
                  onResponder('CANCELAR');
                }}
                cargando={respondiendo}
                style={estilos.botonAccion}
              />
              <Boton
                titulo="No"
                variante="secundario"
                onPress={() => setConfirmandoCancelar(false)}
                style={estilos.botonAccion}
              />
            </View>
          </View>
        ) : (
          <View style={estilos.acciones}>
            <Boton
              titulo="Realizado"
              onPress={() => onResponder('COMPLETAR')}
              cargando={respondiendo}
              style={estilos.botonAccion}
            />
            <Boton
              titulo="Cancelar"
              variante="secundario"
              onPress={() => setConfirmandoCancelar(true)}
              deshabilitado={respondiendo}
              style={estilos.botonAccion}
            />
          </View>
        ))}

      {puedeCalificar && (
        <View style={estilos.acciones}>
          <Boton titulo="Calificar" onPress={onCalificar} style={estilos.botonAccion} />
        </View>
      )}
    </Tarjeta>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: espaciado.s,
  },
  tituloGrupo: {
    flex: 1,
    gap: 2,
  },
  evento: {
    ...tipografia.subtitulo,
    fontSize: 17,
  },
  contraparte: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    alignSelf: 'flex-start',
    minHeight: 24,
  },
  contraparteNombre: {
    ...tipografia.secundario,
    color: colores.acento,
  },
  estado: {
    borderWidth: 1,
    borderRadius: radios.pastilla,
    paddingHorizontal: espaciado.s,
    paddingVertical: 3,
  },
  estadoTexto: {
    fontSize: 12,
    fontWeight: '700',
  },
  datos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.m,
    marginTop: espaciado.s,
  },
  dato: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  datoTexto: {
    ...tipografia.secundario,
    fontSize: 13,
  },
  mensaje: {
    ...tipografia.secundario,
    fontStyle: 'italic',
    marginTop: espaciado.s,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
    marginTop: espaciado.s,
  },
  acciones: {
    flexDirection: 'row',
    gap: espaciado.s,
    marginTop: espaciado.m,
  },
  botonAccion: {
    flex: 1,
  },
  confirmacion: {
    marginTop: espaciado.s,
  },
  confirmacionTexto: {
    ...tipografia.secundario,
    color: colores.crema,
    textAlign: 'center',
  },
});
