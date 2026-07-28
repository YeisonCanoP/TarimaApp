import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { EcualizadorFondo } from '@/components/EcualizadorFondo';
import { LogoTarima } from '@/components/LogoTarima';
import { Pantalla } from '@/components/Pantalla';
import { colores, espaciado, fuentes, gradientes, tipografia } from '@/theme';

export default function Bienvenida() {
  const router = useRouter();

  return (
    <Pantalla>
      {/* Capas de fondo: glow de escenario + ecualizador de marca */}
      <View pointerEvents="none" style={estilos.glowNaranja} />
      <View pointerEvents="none" style={estilos.glowAmbar} />
      <EcualizadorFondo />

      <View style={estilos.marca}>
        <LogoTarima variante="marca" escala={1.4} />
        <Text style={estilos.nombreMarca}>TARIMA</Text>
      </View>

      <View style={estilos.mensaje}>
        <Text style={estilos.titulo}>
          Tu próximo{'\n'}
          <Text style={estilos.tituloAcento}>toque</Text>
          {'\n'}empieza aquí
        </Text>
        <LinearGradient
          colors={gradientes.marca}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={estilos.subrayado}
        />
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
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: colores.primario,
    opacity: 0.1,
  },
  glowAmbar: {
    position: 'absolute',
    top: 60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colores.acento,
    opacity: 0.06,
  },
  marca: {
    marginTop: espaciado.l,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
  },
  nombreMarca: {
    fontFamily: fuentes.display,
    fontSize: 18,
    letterSpacing: 6,
    color: colores.crema,
  },
  mensaje: {
    flex: 1,
    justifyContent: 'center',
    gap: espaciado.m,
  },
  titulo: {
    fontFamily: fuentes.display,
    fontSize: 38,
    lineHeight: 48,
    letterSpacing: -0.5,
    color: colores.texto,
  },
  tituloAcento: {
    color: colores.primarioClaro,
  },
  subrayado: {
    width: 96,
    height: 6,
    borderRadius: 3,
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
