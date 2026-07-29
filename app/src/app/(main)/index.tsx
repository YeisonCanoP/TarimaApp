import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { EstadoVacio } from '@/components/EstadoVacio';
import { LogoTarima } from '@/components/LogoTarima';
import { MenuOpciones } from '@/components/MenuOpciones';
import { PanelAceptar } from '@/components/PanelAceptar';
import { TarjetaSolicitud } from '@/components/TarjetaSolicitud';
import { useSesion } from '@/context/sesion';
import { useSolicitudes } from '@/hooks/useSolicitudes';
import { colores, espaciado, radios, tipografia } from '@/theme';
import type { Rol, Solicitud } from '@/types';

const PRESENTACION: Record<Rol, { subtitulo: string; buscar?: { titulo: string; texto: string } }> = {
  CLIENTE: {
    subtitulo: 'Contrata música en vivo para tus eventos',
    buscar: { titulo: 'Buscar artistas', texto: 'Explora perfiles, tarifas y calificaciones' },
  },
  ARTISTA: {
    subtitulo: 'Consigue presentaciones y organiza tu sonido y transporte',
    buscar: { titulo: 'Buscar servicios', texto: 'Sonido, transporte y equipos para tus presentaciones' },
  },
  LOGISTICA: {
    subtitulo: 'Recibe solicitudes de artistas y organizadores',
  },
};

export default function Home() {
  const router = useRouter();
  const { usuario, cerrarSesion } = useSesion();
  const { solicitudEnviada, calificado } = useLocalSearchParams<{
    solicitudEnviada?: string;
    calificado?: string;
  }>();
  const { solicitudes, cargando, refrescando, refrescar, responder, respondiendoId, errorAccion } =
    useSolicitudes(usuario?.id ?? 0);
  const [menuAbierto, setMenuAbierto] = useState(false);
  // Solicitud que se está aceptando: el monto se confirma en un panel aparte
  const [aceptando, setAceptando] = useState<Solicitud | null>(null);

  if (!usuario) return null;
  const presentacion = PRESENTACION[usuario.rol];

  // Agrupadas por lo que significan para el usuario, no por su estado interno
  const porResponder = solicitudes.filter(
    (s) => s.estado === 'PENDIENTE' && s.receptor.id === usuario.id
  );
  const esperando = solicitudes.filter((s) => s.estado === 'PENDIENTE' && s.emisor.id === usuario.id);
  const confirmadas = solicitudes.filter((s) => s.estado === 'ACEPTADA');
  const cerradas = solicitudes.filter((s) =>
    ['COMPLETADA', 'RECHAZADA', 'CANCELADA'].includes(s.estado)
  );

  const tarjeta = (s: Solicitud) => (
    <TarjetaSolicitud
      key={s.id}
      solicitud={s}
      usuarioId={usuario.id}
      respondiendo={respondiendoId === s.id}
      error={errorAccion?.id === s.id ? errorAccion.mensaje : null}
      onResponder={(accion) => responder(s.id, accion)}
      onCalificar={() => router.push({ pathname: '/(main)/calificar/[id]', params: { id: s.id } })}
      onVerPerfil={(id) => router.push({ pathname: '/(main)/perfil/[id]', params: { id } })}
      onAceptar={() => setAceptando(s)}
    />
  );

  return (
    <SafeAreaView style={estilos.pantalla} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={estilos.contenido}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refrescando}
            onRefresh={refrescar}
            tintColor={colores.primario}
          />
        }>
        <View style={estilos.encabezado}>
          <LogoTarima variante="marca" />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Opciones"
            onPress={() => setMenuAbierto(true)}
            hitSlop={8}
            style={estilos.opciones}>
            <Ionicons name="ellipsis-horizontal" size={20} color={colores.crema} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver mi perfil"
          onPress={() => router.push('/(main)/mi-perfil')}
          style={({ pressed }) => [estilos.saludo, pressed && { opacity: 0.85 }]}>
          <Avatar nombre={usuario.nombre} tamano={48} />
          <View style={estilos.saludoTexto}>
            <Text style={estilos.nombre} numberOfLines={1}>
              {usuario.nombre}
            </Text>
            <Text style={tipografia.secundario}>{presentacion.subtitulo}</Text>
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

        {presentacion.buscar && (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/(main)/busqueda')}
            style={({ pressed }) => [estilos.cta, pressed && { opacity: 0.9 }]}>
            <View style={estilos.ctaIcono}>
              <Ionicons name="search" size={22} color={colores.acento} />
            </View>
            <View style={estilos.ctaTexto}>
              <Text style={estilos.ctaTitulo}>{presentacion.buscar.titulo}</Text>
              <Text style={tipografia.secundario}>{presentacion.buscar.texto}</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color={colores.primarioClaro} />
          </Pressable>
        )}

        {cargando ? (
          <ActivityIndicator color={colores.primario} style={{ marginTop: espaciado.xl }} />
        ) : solicitudes.length === 0 ? (
          <EstadoVacio
            icono="mail-open-outline"
            titulo="Todavía no tienes solicitudes"
            texto={
              usuario.rol === 'LOGISTICA'
                ? 'Cuando un artista o un organizador te contacte, verás su solicitud aquí.'
                : 'Aquí verás las solicitudes que envíes y las que recibas.'
            }
          />
        ) : (
          <>
            <Seccion
              titulo="Para responder"
              descripcion="Alguien quiere contratarte: acepta o rechaza"
              icono="alert-circle"
              destacada
              cantidad={porResponder.length}>
              {porResponder.map(tarjeta)}
            </Seccion>

            <Seccion
              titulo="Enviadas"
              descripcion="Ya las mandaste, falta que te contesten"
              icono="hourglass-outline"
              cantidad={esperando.length}>
              {esperando.map(tarjeta)}
            </Seccion>

            <Seccion
              titulo="Confirmados"
              descripcion="El trato está cerrado. Cuando pase el evento, marca que se realizó"
              icono="checkmark-circle-outline"
              cantidad={confirmadas.length}>
              {confirmadas.map(tarjeta)}
            </Seccion>

            <Seccion
              titulo="Historial"
              descripcion="Trabajos terminados, rechazados o cancelados"
              icono="time-outline"
              cantidad={cerradas.length}>
              {cerradas.map(tarjeta)}
            </Seccion>
          </>
        )}
      </ScrollView>

      {aceptando && (
        <PanelAceptar
          key={aceptando.id}
          solicitud={aceptando}
          enviando={respondiendoId === aceptando.id}
          onCerrar={() => setAceptando(null)}
          onConfirmar={(monto) => {
            const id = aceptando.id;
            setAceptando(null);
            responder(id, 'ACEPTAR', monto ? Number(monto) : undefined);
          }}
        />
      )}

      <MenuOpciones
        visible={menuAbierto}
        onCerrar={() => setMenuAbierto(false)}
        nombre={usuario.nombre}
        rol={usuario.rol}
        opciones={[
          {
            icono: 'person-outline',
            texto: 'Mi perfil',
            onPress: () => router.push('/(main)/mi-perfil'),
          },
          {
            icono: 'log-out-outline',
            texto: 'Cerrar sesión',
            onPress: cerrarSesion,
            destructiva: true,
          },
        ]}
      />
    </SafeAreaView>
  );
}

interface PropsSeccion {
  titulo: string;
  descripcion: string;
  icono: keyof typeof Ionicons.glyphMap;
  cantidad: number;
  destacada?: boolean;
  children: ReactNode;
}

/** Bloque de solicitudes con su explicación. No se dibuja si está vacío. */
function Seccion({ titulo, descripcion, icono, cantidad, destacada, children }: PropsSeccion) {
  if (cantidad === 0) return null;

  return (
    <View style={estilos.seccion}>
      <View style={estilos.seccionEncabezado}>
        <Ionicons name={icono} size={18} color={destacada ? colores.acento : colores.textoSuave} />
        <Text style={estilos.seccionTitulo}>{titulo}</Text>
        <View style={[estilos.contador, destacada && estilos.contadorDestacado]}>
          <Text style={[estilos.contadorTexto, destacada && estilos.contadorTextoDestacado]}>
            {cantidad}
          </Text>
        </View>
      </View>
      <Text style={estilos.seccionDescripcion}>{descripcion}</Text>
      <View style={estilos.seccionLista}>{children}</View>
    </View>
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
  opciones: {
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
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radios.l,
    padding: espaciado.m,
  },
  saludoTexto: {
    flex: 1,
    gap: 2,
  },
  nombre: {
    ...tipografia.subtitulo,
    fontSize: 18,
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
    gap: espaciado.s,
    marginTop: espaciado.s,
  },
  seccionEncabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.s,
  },
  seccionTitulo: {
    ...tipografia.subtitulo,
    fontSize: 17,
    flex: 1,
  },
  contador: {
    minWidth: 26,
    height: 24,
    borderRadius: radios.pastilla,
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  contadorDestacado: {
    backgroundColor: colores.acento,
    borderColor: colores.acento,
  },
  contadorTexto: {
    ...tipografia.secundario,
    fontSize: 13,
    fontWeight: '700',
  },
  contadorTextoDestacado: {
    color: '#2A1503',
  },
  seccionDescripcion: {
    ...tipografia.secundario,
    fontSize: 13,
  },
  seccionLista: {
    gap: espaciado.m,
    marginTop: espaciado.xs,
  },
});
