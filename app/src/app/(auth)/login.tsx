import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { useAuth } from '@/hooks/useAuth';
import { colores, espaciado, tipografia } from '@/theme';

export default function Login() {
  const router = useRouter();
  const { login, cargando, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const puedeEnviar = email.trim().length > 0 && password.length > 0;

  return (
    <KeyboardAvoidingView
      style={estilos.contenedor}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={estilos.volver}>← Volver</Text>
        </Pressable>

        <View style={estilos.encabezado}>
          <Text style={tipografia.titulo}>Iniciar sesión</Text>
          <Text style={tipografia.secundario}>Bienvenido de vuelta a Tarima</Text>
        </View>

        <View style={estilos.formulario}>
          <CampoTexto
            etiqueta="Correo"
            value={email}
            onChangeText={setEmail}
            placeholder="tu@correo.com"
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />
          <CampoTexto
            etiqueta="Contraseña"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          {!!error && <Text style={estilos.error}>{error}</Text>}

          <Boton
            titulo="Entrar"
            onPress={() => login(email, password)}
            cargando={cargando}
            deshabilitado={!puedeEnviar}
          />
        </View>

        <Pressable onPress={() => router.replace('/(auth)/registro')} hitSlop={8}>
          <Text style={estilos.pie}>
            ¿No tienes cuenta? <Text style={estilos.enlace}>Regístrate</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    flexGrow: 1,
    padding: espaciado.l,
    paddingTop: espaciado.xxl,
    gap: espaciado.xl,
  },
  volver: {
    ...tipografia.cuerpo,
    color: colores.crema,
  },
  encabezado: {
    gap: espaciado.s,
  },
  formulario: {
    gap: espaciado.m,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
    textAlign: 'center',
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
