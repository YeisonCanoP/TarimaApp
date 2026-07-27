import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { LogoTarima } from '@/components/LogoTarima';
import { Pantalla } from '@/components/Pantalla';
import { colores, espaciado, tipografia } from '@/theme';

export default function Bienvenida() {
  const router = useRouter();

  return (
    <Pantalla>
      {/* Glow cálido de escenario, detrás de todo */}
      <View pointerEvents="none" style={estilos.glowNaranja} />
      <View pointerEvents="none" style={estilos.glowAmbar} />

      <View style={estilos.marca}>
        <LogoTarima variante="marca" escala={1.6} />
      </View>

      <View style={estilos.mensaje}>
        <Text style={estilos.titulo}>
          Tu próximo toque{'\n'}empieza aquí<Text style={{ color: colores.acento }}>.</Text>
        </Text>
        <Text style={estilos.eslogan}>
          Artistas, sonido, transporte y clientes de eventos de música en vivo, en un solo lugar.
        </Text>
      </View>

      <View style={estilos.acciones}>
        <Boton titulo="Iniciar sesión" onPress={() => router.push('/(auth)/login')} />
        <Boton
          titulo="Crear cuenta"
          variante="secundario"
          onPress={() => router.push('/(auth)/registro')}
        />
      </View>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  glowNaranja: {
    position: 'absolute',
    top: -140,
    right: -120,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colores.primario,
    opacity: 0.08,
  },
  glowAmbar: {
    position: 'absolute',
    top: 40,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colores.acento,
    opacity: 0.05,
  },
  marca: {
    marginTop: espaciado.xl,
  },
  mensaje: {
    flex: 1,
    justifyContent: 'center',
    gap: espaciado.m,
  },
  titulo: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: '800',
    color: colores.texto,
    letterSpacing: -0.5,
  },
  eslogan: {
    ...tipografia.secundario,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 300,
  },
  acciones: {
    gap: espaciado.m,
    paddingBottom: espaciado.m,
  },
});
