import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text } from 'react-native';

import { gradientes, radios } from '@/theme';

interface Props {
  nombre: string;
  tamano?: number;
}

/** Círculo con iniciales sobre el gradiente de marca. */
export function Avatar({ nombre, tamano = 44 }: Props) {
  const iniciales = nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <LinearGradient
      colors={gradientes.marca}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[estilos.circulo, { width: tamano, height: tamano }]}>
      <Text style={[estilos.texto, { fontSize: tamano * 0.34 }]}>{iniciales}</Text>
    </LinearGradient>
  );
}

const estilos = StyleSheet.create({
  circulo: {
    borderRadius: radios.pastilla,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontWeight: '800',
    color: '#2A1503',
  },
});
