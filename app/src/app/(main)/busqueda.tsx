import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { BotonVolver } from '@/components/BotonVolver';
import { Chip } from '@/components/Chip';
import { EstadoVacio } from '@/components/EstadoVacio';
import { Pantalla } from '@/components/Pantalla';
import { TarjetaResultado } from '@/components/TarjetaResultado';
import { useSesion } from '@/context/sesion';
import { useBusqueda } from '@/hooks/useBusqueda';
import { colores, espaciado, radios, tipografia } from '@/theme';
import { ETIQUETA_SERVICIO, ETIQUETA_TIPO_ARTISTA } from '@/utils/formato';

const GENEROS = ['rock', 'pop', 'salsa', 'acústico', 'indie', 'cumbia'];
const SERVICIOS = ['SONIDO', 'TRANSPORTE', 'EQUIPOS'] as const;

export default function Busqueda() {
  const router = useRouter();
  const { usuario } = useSesion();
  const rol = usuario?.rol ?? 'CLIENTE';
  const { filtros, setFiltros, artistas, logistica, cargando, primeraCarga, error } =
    useBusqueda(rol);

  const buscaArtistas = rol !== 'ARTISTA';

  const resultados = buscaArtistas
    ? artistas.map((a) => ({
        id: a.usuario_id,
        nombre: a.nombre,
        ciudad: a.ciudad,
        subtitulo: `${ETIQUETA_TIPO_ARTISTA[a.tipo]} · ${a.generos}`,
        tarifa: a.tarifa_base,
        calificacion: a.calificacion,
      }))
    : logistica.map((l) => ({
        id: l.usuario_id,
        nombre: l.nombre,
        ciudad: l.ciudad,
        subtitulo: l.servicios.map((s) => ETIQUETA_SERVICIO[s]).join(' · '),
        tarifa: l.tarifa_base,
        calificacion: l.calificacion,
      }));

  return (
    <Pantalla>
      <View style={estilos.encabezado}>
        <BotonVolver />
        <Text style={tipografia.titulo}>
          {buscaArtistas ? 'Buscar artistas' : 'Buscar servicios'}
        </Text>

        <View style={estilos.barra}>
          <Ionicons name="search" size={18} color={colores.textoSuave} />
          <TextInput
            accessibilityLabel="Buscar"
            value={filtros.q}
            onChangeText={(q) => setFiltros({ ...filtros, q })}
            placeholder={buscaArtistas ? 'Nombre o género musical…' : 'Nombre o tipo de servicio…'}
            placeholderTextColor={colores.textoSuave}
            style={estilos.campo}
            autoCorrect={false}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          {cargando && !primeraCarga ? (
            <ActivityIndicator size="small" color={colores.textoSuave} />
          ) : filtros.q.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Borrar búsqueda"
              onPress={() => setFiltros({ ...filtros, q: '' })}
              hitSlop={10}>
              <Ionicons name="close-circle" size={18} color={colores.textoSuave} />
            </Pressable>
          ) : null}
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          data={buscaArtistas ? GENEROS : [...SERVICIOS]}
          keyExtractor={(item) => item}
          contentContainerStyle={estilos.chips}
          renderItem={({ item }) =>
            buscaArtistas ? (
              <Chip
                texto={item}
                activo={filtros.genero === item}
                onPress={() =>
                  setFiltros({ ...filtros, genero: filtros.genero === item ? null : item })
                }
              />
            ) : (
              <Chip
                texto={ETIQUETA_SERVICIO[item as keyof typeof ETIQUETA_SERVICIO]}
                activo={filtros.tipoServicio === item}
                onPress={() =>
                  setFiltros({ ...filtros, tipoServicio: filtros.tipoServicio === item ? null : item })
                }
              />
            )
          }
        />
      </View>

      {primeraCarga ? (
        <ActivityIndicator color={colores.primario} style={{ marginTop: espaciado.xl }} />
      ) : error ? (
        <EstadoVacio icono="cloud-offline-outline" titulo="Sin conexión" texto={error} />
      ) : resultados.length === 0 ? (
        <EstadoVacio
          icono="musical-note-outline"
          titulo="Sin resultados"
          texto="Prueba con otro nombre o quita los filtros que tengas puestos."
        />
      ) : (
        <FlatList
          data={resultados}
          keyExtractor={(item) => String(item.id)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={estilos.lista}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          renderItem={({ item }) => (
            <TarjetaResultado
              nombre={item.nombre}
              ciudad={item.ciudad}
              subtitulo={item.subtitulo}
              tarifa={item.tarifa}
              calificacion={item.calificacion}
              onPress={() =>
                router.push({ pathname: '/(main)/perfil/[id]', params: { id: item.id } })
              }
            />
          )}
        />
      )}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    gap: espaciado.m,
    paddingBottom: espaciado.m,
  },
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.s,
    backgroundColor: colores.superficie,
    borderWidth: 1.5,
    borderColor: colores.borde,
    borderRadius: radios.pastilla,
    paddingHorizontal: espaciado.m,
    minHeight: 50,
  },
  campo: {
    flex: 1,
    ...tipografia.cuerpo,
    paddingVertical: 12,
  },
  chips: {
    gap: espaciado.s,
  },
  lista: {
    gap: espaciado.m,
    paddingBottom: espaciado.xl,
  },
});
