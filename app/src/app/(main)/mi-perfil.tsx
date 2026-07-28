import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Boton } from '@/components/Boton';
import { BotonVolver } from '@/components/BotonVolver';
import { Chip } from '@/components/Chip';
import { ResumenEstrellas } from '@/components/Estrellas';
import { ListaReseñas } from '@/components/ListaReseñas';
import { Pantalla } from '@/components/Pantalla';
import { Tarjeta } from '@/components/Tarjeta';
import { useSesion } from '@/context/sesion';
import { usePerfil } from '@/hooks/usePerfil';
import { colores, espaciado, tipografia } from '@/theme';
import type { Rol } from '@/types';
import { ETIQUETA_SERVICIO, ETIQUETA_TIPO_ARTISTA, formatearCOP } from '@/utils/formato';

const ETIQUETA_ROL: Record<Rol, string> = {
  CLIENTE: 'Cliente',
  ARTISTA: 'Artista',
  LOGISTICA: 'Logística',
};

export default function MiPerfil() {
  const { usuario, cerrarSesion } = useSesion();
  const [confirmandoSalida, setConfirmandoSalida] = useState(false);
  const { perfil, reseñas } = usePerfil(usuario?.id ?? 0);

  if (!usuario) return null;
  const datos = perfil ?? usuario;
  const pa = datos.perfil_artista;
  const pl = datos.perfil_logistica;
  const tarifa = pa?.tarifa_base ?? pl?.tarifa_base;

  return (
    <Pantalla scroll>
      <BotonVolver />

      <View style={estilos.cabecera}>
        <Avatar nombre={datos.nombre} tamano={84} />
        <Text style={estilos.nombre}>{datos.nombre}</Text>
        <Chip texto={ETIQUETA_ROL[datos.rol]} activo />
        <View style={estilos.ubicacion}>
          <Ionicons name="location-outline" size={15} color={colores.textoSuave} />
          <Text style={tipografia.secundario}>{datos.ciudad}</Text>
        </View>
        <ResumenEstrellas resumen={perfil?.calificacion} tamano={18} />
      </View>

      <Tarjeta>
        <Text style={estilos.seccionTitulo}>Cuenta</Text>
        <View style={estilos.fila}>
          <Ionicons name="mail-outline" size={16} color={colores.textoSuave} />
          <Text style={tipografia.secundario}>{datos.email}</Text>
        </View>
      </Tarjeta>

      {(pa || pl) && (
        <Tarjeta>
          <Text style={estilos.seccionTitulo}>Mi perfil profesional</Text>
          <View style={estilos.etiquetas}>
            {pa && <Chip texto={ETIQUETA_TIPO_ARTISTA[pa.tipo]} />}
            {pa?.generos.split(',').map((g) => <Chip key={g} texto={g.trim()} />)}
            {pl?.servicios.map((s) => <Chip key={s} texto={ETIQUETA_SERVICIO[s]} />)}
          </View>
          <Text style={estilos.descripcion}>{pa?.descripcion ?? pl?.descripcion}</Text>
          {tarifa != null && (
            <Text style={estilos.tarifa}>Tarifa base: {formatearCOP(tarifa)}</Text>
          )}
        </Tarjeta>
      )}

      <ListaReseñas reseñas={reseñas} titulo="Lo que dicen de ti" />

      {confirmandoSalida ? (
        <View style={estilos.salida}>
          <Text style={estilos.salidaTexto}>¿Seguro que quieres cerrar sesión?</Text>
          <View style={estilos.salidaBotones}>
            <Boton titulo="Sí, salir" onPress={cerrarSesion} style={estilos.salidaBoton} />
            <Boton
              titulo="Cancelar"
              variante="secundario"
              onPress={() => setConfirmandoSalida(false)}
              style={estilos.salidaBoton}
            />
          </View>
        </View>
      ) : (
        <Boton
          titulo="Cerrar sesión"
          variante="secundario"
          onPress={() => setConfirmandoSalida(true)}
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
  seccionTitulo: {
    ...tipografia.subtitulo,
    fontSize: 16,
    marginBottom: espaciado.s,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.s,
  },
  etiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.s,
    marginBottom: espaciado.s,
  },
  descripcion: {
    ...tipografia.secundario,
    lineHeight: 22,
  },
  tarifa: {
    ...tipografia.secundario,
    color: colores.acento,
    fontWeight: '700',
    marginTop: espaciado.s,
  },
  salida: {
    gap: espaciado.s,
  },
  salidaTexto: {
    ...tipografia.secundario,
    color: colores.crema,
    textAlign: 'center',
  },
  salidaBotones: {
    flexDirection: 'row',
    gap: espaciado.s,
  },
  salidaBoton: {
    flex: 1,
  },
});
