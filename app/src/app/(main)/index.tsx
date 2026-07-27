import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { useSesion } from '@/context/sesion';
import { colores, espaciado, tipografia } from '@/theme';

const SALUDO_POR_ROL = {
  CLIENTE: 'Encuentra el artista para tu evento',
  ARTISTA: 'Consigue toques y coordina tu logística',
  LOGISTICA: 'Revisa las solicitudes de tus servicios',
} as const;

// Home por rol: se completa en la Fase 4 (búsqueda y solicitudes)
export default function Home() {
  const { usuario, cerrarSesion } = useSesion();
  if (!usuario) return null;

  return (
    <View style={estilos.contenedor}>
      <Text style={tipografia.titulo}>Hola, {usuario.nombre.split(' ')[0]}</Text>
      <Text style={tipografia.secundario}>{SALUDO_POR_ROL[usuario.rol]}</Text>
      <Boton titulo="Cerrar sesión" variante="secundario" onPress={cerrarSesion} />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: espaciado.l,
    justifyContent: 'center',
    gap: espaciado.m,
  },
});
