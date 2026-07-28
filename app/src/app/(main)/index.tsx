import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { EstadoVacio } from '@/components/EstadoVacio';
import { LogoTarima } from '@/components/LogoTarima';
import { TarjetaSolicitud } from '@/components/TarjetaSolicitud';
import { useSesion } from '@/context/sesion';
import { useSolicitudes } from '@/hooks/useSolicitudes';
import { colores, espaciado, radios, tipografia } from '@/theme';

const BUSQUEDA_POR_ROL = {
  CLIENTE: { titulo: 'Buscar artistas', texto: 'Encuentra música en vivo para tu evento' },
  ARTISTA: { titulo: 'Buscar logística', texto: 'Sonido, transporte y equipos para tus toques' },
} as const;

export default function Home() {
  const router = useRouter();
  const { usuario } = useSesion();
  const { solicitudEnviada, calificado } = useLocalSearchParams<{
    solicitudEnviada?: string;
    calificado?: string;
  }>();
  const { solicitudes, cargando, refrescando, refrescar, responder, respondiendoId, errorAccion } =
    useSolicitudes(usuario?.id ?? 0);

  if (!usuario) return null;
  const busqueda = usuario.rol !== 'LOGISTICA' ? BUSQUEDA_POR_ROL[usuario.rol] : null;

  return (
    <SafeAreaView style={estilos.pantalla} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={estilos.contenido}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refrescando} onRefresh={refrescar} tintColor={colores.primario} />
        }>
        <View style={estilos.encabezado}>
          <LogoTarima variante="marca" />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Mi perfil"
            onPress={() => router.push('/(main)/mi-perfil')}
            hitSlop={8}
            style={estilos.salir}>
            <Ionicons name="person-outline" size={20} color={colores.textoSuave} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver mi perfil"
          onPress={() => router.push('/(main)/mi-perfil')}
          style={({ pressed }) => [estilos.saludo, pressed && { opacity: 0.85 }]}>
          <Avatar nombre={usuario.nombre} tamano={48} />
          <View style={estilos.saludoTexto}>
            <Text style={tipografia.secundario}>Hola,</Text>
            <Text style={estilos.nombre} numberOfLines={1}>
              {usuario.nombre}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colores.textoSuave} />
        </Pressable>

        {(!!solicitudEnviada || !!calificado) && (
          <View style={estilos.aviso}>
            <Ionicons name="checkmark-circle" size={18} color={colores.exito} />
            <Text style={estilos.avisoTexto}>
              {solicitudEnviada ? 'Tu solicitud fue enviada' : 'Gracias por calificar'}
            </Text>
          </View>
        )}

        {busqueda && (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/(main)/busqueda')}
            style={({ pressed }) => [estilos.cta, pressed && { opacity: 0.9 }]}>
            <View style={estilos.ctaIcono}>
              <Ionicons name="search" size={22} color={colores.acento} />
            </View>
            <View style={estilos.ctaTexto}>
              <Text style={estilos.ctaTitulo}>{busqueda.titulo}</Text>
              <Text style={tipografia.secundario}>{busqueda.texto}</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color={colores.primarioClaro} />
          </Pressable>
        )}

        <Text style={estilos.seccion}>
          {usuario.rol === 'LOGISTICA' ? 'Solicitudes recibidas' : 'Mis solicitudes'}
        </Text>

        {cargando ? (
          <ActivityIndicator color={colores.primario} style={{ marginTop: espaciado.l }} />
        ) : solicitudes.length === 0 ? (
          <EstadoVacio
            icono="mail-open-outline"
            titulo="Nada por aquí todavía"
            texto={
              usuario.rol === 'LOGISTICA'
                ? 'Cuando un artista solicite tus servicios, aparecerá aquí.'
                : 'Cuando envíes o recibas solicitudes, aparecerán aquí.'
            }
          />
        ) : (
          <View style={estilos.lista}>
            {solicitudes.map((s) => (
              <TarjetaSolicitud
                key={s.id}
                solicitud={s}
                usuarioId={usuario.id}
                respondiendo={respondiendoId === s.id}
                error={errorAccion?.id === s.id ? errorAccion.mensaje : null}
                onResponder={(accion) => responder(s.id, accion)}
                onCalificar={() =>
                  router.push({ pathname: '/(main)/calificar/[id]', params: { id: s.id } })
                }
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: espaciado.l,
    paddingBottom: espaciado.xxl,
    gap: espaciado.m,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  salir: {
    width: 44,
    height: 44,
    borderRadius: radios.pastilla,
    backgroundColor: colores.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saludo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
    marginTop: espaciado.s,
  },
  saludoTexto: {
    flex: 1,
  },
  nombre: {
    ...tipografia.titulo,
  },
  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.s,
    backgroundColor: colores.superficie,
    borderRadius: radios.m,
    borderWidth: 1,
    borderColor: colores.exito,
    padding: espaciado.m,
  },
  avisoTexto: {
    ...tipografia.secundario,
    color: colores.exito,
    fontWeight: '600',
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radios.l,
    padding: espaciado.m,
  },
  ctaIcono: {
    width: 46,
    height: 46,
    borderRadius: radios.m,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaTexto: {
    flex: 1,
    gap: 2,
  },
  ctaTitulo: {
    ...tipografia.subtitulo,
    fontSize: 17,
  },
  seccion: {
    ...tipografia.subtitulo,
    marginTop: espaciado.s,
  },
  lista: {
    gap: espaciado.m,
  },
});
