import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { colores, espaciado, tipografia } from '@/theme';

export default function Bienvenida() {
  const router = useRouter();

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.centro}>
        <Text style={estilos.logo}>
          Tarima<Text style={{ color: colores.acento }}>.</Text>
        </Text>
        <Text style={estilos.lema}>
          Conecta artistas, logística y clientes{'\n'}para eventos de música en vivo
        </Text>
      </View>

      <View style={estilos.acciones}>
        <Boton titulo="Iniciar sesión" onPress={() => router.push('/(auth)/login')} />
        <Boton
          titulo="Registrarse"
          variante="secundario"
          onPress={() => router.push('/(auth)/registro')}
        />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: espaciado.l,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaciado.m,
  },
  logo: {
    fontSize: 56,
    fontWeight: '800',
    color: colores.primario,
    letterSpacing: -1,
  },
  lema: {
    ...tipografia.secundario,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  acciones: {
    gap: espaciado.m,
    paddingBottom: espaciado.xl,
  },
});
