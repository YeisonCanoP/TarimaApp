import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { EcualizadorFondo } from '@/components/EcualizadorFondo';
import { LogoTarima } from '@/components/LogoTarima';
import { Pantalla } from '@/components/Pantalla';
import { useSesion } from '@/context/sesion';
import { colores, espaciado, gradientes, radios, tipografia } from '@/theme';

const SALUDO_POR_ROL = {
  CLIENTE: 'Encuentra el artista para tu evento',
  ARTISTA: 'Consigue toques y coordina tu logística',
  LOGISTICA: 'Revisa las solicitudes de tus servicios',
} as const;

// Home por rol: se completa en la Fase 4 (búsqueda y solicitudes)
export default function Home() {
  const { usuario, cerrarSesion } = useSesion();
  if (!usuario) return null;

  const iniciales = usuario.nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <Pantalla>
      <EcualizadorFondo />

      <View style={estilos.encabezado}>
        <LogoTarima variante="marca" />
        <LinearGradient
          colors={gradientes.marca}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={estilos.avatar}>
          <Text style={estilos.avatarTexto}>{iniciales}</Text>
        </LinearGradient>
      </View>

      <View style={estilos.centro}>
        <Text style={tipografia.secundario}>Hola,</Text>
        <Text style={tipografia.display} numberOfLines={2}>
          {usuario.nombre}
        </Text>
        <Text style={estilos.saludoRol}>{SALUDO_POR_ROL[usuario.rol]}</Text>
      </View>

      <Boton titulo="Cerrar sesión" variante="secundario" onPress={cerrarSesion} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radios.pastilla,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTexto: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2A1503',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    gap: espaciado.s,
  },
  saludoRol: {
    ...tipografia.secundario,
    fontSize: 16,
    marginTop: espaciado.s,
  },
});
