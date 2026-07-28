import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { ResumenEstrellas } from '@/components/Estrellas';
import { Tarjeta } from '@/components/Tarjeta';
import { colores, espaciado, tipografia } from '@/theme';
import type { ResumenCalificacion } from '@/types';
import { formatearCOP } from '@/utils/formato';

interface Props {
  nombre: string;
  ciudad: string;
  subtitulo: string;
  tarifa: number;
  calificacion: ResumenCalificacion;
  onPress: () => void;
}

/** Tarjeta de resultado de búsqueda (artista o proveedor de logística). */
export function TarjetaResultado({ nombre, ciudad, subtitulo, tarifa, calificacion, onPress }: Props) {
  return (
    <Tarjeta onPress={onPress}>
      <View style={estilos.fila}>
        <Avatar nombre={nombre} tamano={52} />
        <View style={estilos.info}>
          <Text style={estilos.nombre} numberOfLines={1}>
            {nombre}
          </Text>
          <Text style={tipografia.secundario} numberOfLines={1}>
            {subtitulo}
          </Text>
          <ResumenEstrellas resumen={calificacion} tamano={13} />
          <View style={estilos.pie}>
            <Ionicons name="location-outline" size={13} color={colores.textoSuave} />
            <Text style={estilos.ciudad}>{ciudad}</Text>
            <Text style={estilos.tarifa}>{formatearCOP(tarifa)}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colores.textoSuave} />
      </View>
    </Tarjeta>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nombre: {
    ...tipografia.subtitulo,
    fontSize: 17,
  },
  pie: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.xs,
    marginTop: 2,
  },
  ciudad: {
    ...tipografia.secundario,
    fontSize: 13,
  },
  tarifa: {
    ...tipografia.secundario,
    fontSize: 13,
    color: colores.acento,
    fontWeight: '700',
    marginLeft: 'auto',
  },
});
