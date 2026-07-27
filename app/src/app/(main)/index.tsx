import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { LogoTarima } from '@/components/LogoTarima';
import { Pantalla } from '@/components/Pantalla';
import { useSesion } from '@/context/sesion';
import { espaciado, tipografia } from '@/theme';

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
    <Pantalla>
      <LogoTarima variante="marca" />
      <View style={estilos.centro}>
        <Text style={tipografia.titulo}>Hola, {usuario.nombre}</Text>
        <Text style={tipografia.secundario}>{SALUDO_POR_ROL[usuario.rol]}</Text>
      </View>
      <Boton titulo="Cerrar sesión" variante="secundario" onPress={cerrarSesion} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    gap: espaciado.s,
  },
});
