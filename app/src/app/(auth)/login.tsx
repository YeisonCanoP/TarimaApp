import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { BotonVolver } from '@/components/BotonVolver';
import { CampoTexto } from '@/components/CampoTexto';
import { LogoTarima } from '@/components/LogoTarima';
import { Pantalla } from '@/components/Pantalla';
import { useAuth } from '@/hooks/useAuth';
import { colores, espaciado, tipografia } from '@/theme';

export default function Login() {
  const router = useRouter();
  const { login, cargando, error, setError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const escribir = (setter: (v: string) => void) => (valor: string) => {
    setError(null);
    setter(valor);
  };

  const puedeEnviar = email.trim().length > 0 && password.length > 0;

  return (
    <Pantalla scroll>
      <BotonVolver />

      <View style={estilos.encabezado}>
        <LogoTarima variante="marca" />
        <Text style={tipografia.titulo}>Inicia sesión</Text>
        <Text style={tipografia.secundario}>¡Qué bueno verte de nuevo!</Text>
      </View>

      <View style={estilos.formulario}>
        <CampoTexto
          etiqueta="Correo"
          value={email}
          onChangeText={escribir(setEmail)}
          placeholder="tu@correo.com"
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
        />
        <CampoTexto
          etiqueta="Contraseña"
          value={password}
          onChangeText={escribir(setPassword)}
          placeholder="••••••••"
          secureTextEntry
          autoComplete="current-password"
        />

        {!!error && <Text style={estilos.error}>{error}</Text>}

        <Boton
          titulo="Entrar"
          onPress={() => login(email, password)}
          cargando={cargando}
          deshabilitado={!puedeEnviar}
        />
      </View>

      <Pressable
        accessibilityRole="link"
        onPress={() => router.replace('/(auth)/registro')}
        style={estilos.pieBoton}>
        <Text style={estilos.pie}>
          ¿No tienes cuenta? <Text style={estilos.enlace}>Crea una</Text>
        </Text>
      </Pressable>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    gap: espaciado.s,
    marginTop: espaciado.m,
  },
  formulario: {
    gap: espaciado.m,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
    textAlign: 'center',
  },
  pieBoton: {
    minHeight: 44,
    justifyContent: 'center',
  },
  pie: {
    ...tipografia.secundario,
    textAlign: 'center',
  },
  enlace: {
    color: colores.acento,
    fontWeight: '600',
  },
});
