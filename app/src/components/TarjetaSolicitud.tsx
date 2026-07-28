import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { Tarjeta } from '@/components/Tarjeta';
import { colores, espaciado, radios, tipografia } from '@/theme';
import type { EstadoSolicitud, Solicitud } from '@/types';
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
  onResponder?: (accion: 'ACEPTAR' | 'RECHAZAR') => void;
}

/** Tarjeta de una solicitud: evento, contraparte, estado y acciones del receptor. */
export function TarjetaSolicitud({ solicitud, usuarioId, respondiendo, error, onResponder }: Props) {
  const esReceptor = solicitud.receptor.id === usuarioId;
  const contraparte = esReceptor ? solicitud.emisor : solicitud.receptor;
  const puedeResponder = esReceptor && solicitud.estado === 'PENDIENTE' && !!onResponder;

  return (
    <Tarjeta>
      <View style={estilos.encabezado}>
        <View style={estilos.tituloGrupo}>
          <Text style={estilos.evento} numberOfLines={1}>
            {solicitud.evento.nombre}
          </Text>
          <Text style={tipografia.secundario}>
            {esReceptor ? 'De' : 'Para'} {contraparte.nombre}
          </Text>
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

      {puedeResponder && (
        <View style={estilos.acciones}>
          <Boton
            titulo="Aceptar"
            onPress={() => onResponder('ACEPTAR')}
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
});
