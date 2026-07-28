import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Boton } from '@/components/Boton';
import { BotonVolver } from '@/components/BotonVolver';
import { Chip } from '@/components/Chip';
import { EstadoVacio } from '@/components/EstadoVacio';
import { ResumenEstrellas } from '@/components/Estrellas';
import { ListaReseñas } from '@/components/ListaReseñas';
import { Pantalla } from '@/components/Pantalla';
import { Tarjeta } from '@/components/Tarjeta';
import { useSesion } from '@/context/sesion';
import { usePerfil } from '@/hooks/usePerfil';
import { colores, espaciado, tipografia } from '@/theme';
import { ETIQUETA_SERVICIO, ETIQUETA_TIPO_ARTISTA, formatearCOP } from '@/utils/formato';

export default function DetallePerfil() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { usuario } = useSesion();
  const { perfil, reseñas, cargando, error } = usePerfil(Number(id));

  if (cargando) {
    return (
      <Pantalla>
        <BotonVolver />
        <ActivityIndicator color={colores.primario} style={{ marginTop: espaciado.xl }} />
      </Pantalla>
    );
  }

  if (error || !perfil) {
    return (
      <Pantalla>
        <BotonVolver />
        <EstadoVacio
          icono="alert-circle-outline"
          titulo="No se pudo cargar"
          texto={error ?? 'El perfil no existe'}
        />
      </Pantalla>
    );
  }

  const pa = perfil.perfil_artista;
  const pl = perfil.perfil_logistica;
  const descripcion = pa?.descripcion ?? pl?.descripcion;
  const tarifa = pa?.tarifa_base ?? pl?.tarifa_base;

  // Reglas 2-4: cliente solicita artistas; artista solicita logística
  const puedeSolicitar =
    (usuario?.rol === 'CLIENTE' && perfil.rol === 'ARTISTA') ||
    (usuario?.rol === 'ARTISTA' && perfil.rol === 'LOGISTICA');

  return (
    <Pantalla scroll>
      <BotonVolver />

      <View style={estilos.cabecera}>
        <Avatar nombre={perfil.nombre} tamano={84} />
        <Text style={estilos.nombre}>{perfil.nombre}</Text>
        <View style={estilos.ubicacion}>
          <Ionicons name="location-outline" size={15} color={colores.textoSuave} />
          <Text style={tipografia.secundario}>{perfil.ciudad}</Text>
        </View>
        <ResumenEstrellas resumen={perfil.calificacion} tamano={18} />
        <View style={estilos.etiquetas}>
          {pa && <Chip texto={ETIQUETA_TIPO_ARTISTA[pa.tipo]} activo />}
          {pa?.generos.split(',').map((g) => <Chip key={g} texto={g.trim()} />)}
          {pl?.servicios.map((s) => <Chip key={s} texto={ETIQUETA_SERVICIO[s]} activo />)}
        </View>
      </View>

      {!!descripcion && (
        <Tarjeta>
          <Text style={estilos.seccionTitulo}>Acerca de</Text>
          <Text style={estilos.descripcion}>{descripcion}</Text>
        </Tarjeta>
      )}

      {tarifa != null && (
        <Tarjeta>
          <View style={estilos.tarifaFila}>
            <View>
              <Text style={estilos.seccionTitulo}>Tarifa base</Text>
              <Text style={tipografia.secundario}>Por presentación o servicio</Text>
            </View>
            <Text style={estilos.tarifa}>{formatearCOP(tarifa)}</Text>
          </View>
        </Tarjeta>
      )}

      {!!pa?.video_url && (
        <Pressable
          accessibilityRole="link"
          onPress={() => Linking.openURL(pa.video_url!)}
          style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <Tarjeta>
            <View style={estilos.videoFila}>
              <Ionicons name="logo-youtube" size={20} color={colores.error} />
              <Text style={estilos.videoTexto}>Ver videos del artista</Text>
              <Ionicons name="open-outline" size={16} color={colores.textoSuave} />
            </View>
          </Tarjeta>
        </Pressable>
      )}

      <ListaReseñas reseñas={reseñas} />

      {puedeSolicitar && (
        <Boton
          titulo="Enviar solicitud"
          onPress={() =>
            router.push({ pathname: '/(main)/solicitar/[id]', params: { id: perfil.id } })
          }
          style={{ marginTop: espaciado.s }}
        />
      )}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  cabecera: {
    alignItems: 'center',
    gap: espaciado.s,
  },
  nombre: {
    ...tipografia.titulo,
    textAlign: 'center',
    marginTop: espaciado.s,
  },
  ubicacion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  etiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: espaciado.s,
    marginTop: espaciado.s,
  },
  seccionTitulo: {
    ...tipografia.subtitulo,
    fontSize: 16,
    marginBottom: espaciado.xs,
  },
  descripcion: {
    ...tipografia.cuerpo,
    color: colores.textoSuave,
    lineHeight: 24,
  },
  tarifaFila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tarifa: {
    ...tipografia.subtitulo,
    color: colores.acento,
  },
  videoFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.s,
  },
  videoTexto: {
    ...tipografia.cuerpo,
    flex: 1,
  },
});
