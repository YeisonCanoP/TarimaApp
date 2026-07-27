import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Chip } from '@/components/Chip';
import { Tarjeta } from '@/components/Tarjeta';
import { useAuth } from '@/hooks/useAuth';
import { colores, espaciado, tipografia } from '@/theme';
import type { Rol, TipoArtista, TipoServicio } from '@/types';

const ROLES: { rol: Rol; titulo: string; descripcion: string }[] = [
  { rol: 'CLIENTE', titulo: 'Cliente', descripcion: 'Busca y contrata artistas para tus eventos' },
  { rol: 'ARTISTA', titulo: 'Artista', descripcion: 'Consigue presentaciones y coordina tu logística' },
  { rol: 'LOGISTICA', titulo: 'Logística', descripcion: 'Ofrece sonido, transporte o alquiler de equipos' },
];

const TIPOS_ARTISTA: TipoArtista[] = ['SOLISTA', 'BANDA'];
const TIPOS_SERVICIO: TipoServicio[] = ['SONIDO', 'TRANSPORTE', 'EQUIPOS'];

export default function Registro() {
  const router = useRouter();
  const { registrar, cargando, error, setError } = useAuth();

  const [rol, setRol] = useState<Rol | null>(null);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ciudad, setCiudad] = useState('');
  // Perfil artista
  const [tipoArtista, setTipoArtista] = useState<TipoArtista>('SOLISTA');
  const [generos, setGeneros] = useState('');
  // Perfil logística
  const [tipoServicio, setTipoServicio] = useState<TipoServicio>('SONIDO');
  // Compartidos entre perfiles
  const [descripcion, setDescripcion] = useState('');
  const [tarifa, setTarifa] = useState('');

  const datosBasicosCompletos =
    !!rol && nombre.trim() && email.trim() && password.length >= 4 && ciudad.trim();
  const perfilCompleto =
    rol === 'CLIENTE' ||
    (rol === 'ARTISTA' && generos.trim() && descripcion.trim() && tarifa.trim()) ||
    (rol === 'LOGISTICA' && descripcion.trim() && tarifa.trim());

  const enviar = () => {
    if (!rol) return;
    const tarifaNumero = Number(tarifa);
    if (rol !== 'CLIENTE' && (Number.isNaN(tarifaNumero) || tarifaNumero < 0)) {
      setError('La tarifa debe ser un número válido');
      return;
    }
    registrar({
      nombre: nombre.trim(),
      email,
      password,
      ciudad: ciudad.trim(),
      rol,
      ...(rol === 'ARTISTA' && {
        perfil_artista: {
          tipo: tipoArtista,
          generos: generos.trim(),
          descripcion: descripcion.trim(),
          tarifa_base: tarifaNumero,
        },
      }),
      ...(rol === 'LOGISTICA' && {
        perfil_logistica: {
          tipo_servicio: tipoServicio,
          descripcion: descripcion.trim(),
          tarifa_base: tarifaNumero,
        },
      }),
    });
  };

  return (
    <KeyboardAvoidingView
      style={estilos.contenedor}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={estilos.volver}>← Volver</Text>
        </Pressable>

        <View style={estilos.encabezado}>
          <Text style={tipografia.titulo}>Crear cuenta</Text>
          <Text style={tipografia.secundario}>¿Cómo vas a usar Tarima?</Text>
        </View>

        <View style={estilos.roles}>
          {ROLES.map(({ rol: r, titulo, descripcion: desc }) => (
            <Tarjeta key={r} onPress={() => setRol(r)} seleccionada={rol === r}>
              <Text style={estilos.rolTitulo}>{titulo}</Text>
              <Text style={tipografia.secundario}>{desc}</Text>
            </Tarjeta>
          ))}
        </View>

        {!!rol && (
          <View style={estilos.formulario}>
            <CampoTexto etiqueta="Nombre" value={nombre} onChangeText={setNombre} placeholder={rol === 'ARTISTA' ? 'Tu nombre artístico' : 'Tu nombre'} />
            <CampoTexto
              etiqueta="Correo"
              value={email}
              onChangeText={setEmail}
              placeholder="tu@correo.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <CampoTexto
              etiqueta="Contraseña"
              value={password}
              onChangeText={setPassword}
              placeholder="Mínimo 4 caracteres"
              secureTextEntry
            />
            <CampoTexto etiqueta="Ciudad" value={ciudad} onChangeText={setCiudad} placeholder="Medellín" />

            {rol === 'ARTISTA' && (
              <>
                <Text style={estilos.etiquetaGrupo}>Tipo</Text>
                <View style={estilos.chips}>
                  {TIPOS_ARTISTA.map((t) => (
                    <Chip key={t} texto={t === 'SOLISTA' ? 'Solista' : 'Banda'} activo={tipoArtista === t} onPress={() => setTipoArtista(t)} />
                  ))}
                </View>
                <CampoTexto
                  etiqueta="Géneros musicales"
                  value={generos}
                  onChangeText={setGeneros}
                  placeholder="rock, pop, acústico"
                  autoCapitalize="none"
                />
              </>
            )}

            {rol === 'LOGISTICA' && (
              <>
                <Text style={estilos.etiquetaGrupo}>Servicio que ofreces</Text>
                <View style={estilos.chips}>
                  {TIPOS_SERVICIO.map((t) => (
                    <Chip
                      key={t}
                      texto={t === 'SONIDO' ? 'Sonido' : t === 'TRANSPORTE' ? 'Transporte' : 'Equipos'}
                      activo={tipoServicio === t}
                      onPress={() => setTipoServicio(t)}
                    />
                  ))}
                </View>
              </>
            )}

            {rol !== 'CLIENTE' && (
              <>
                <CampoTexto
                  etiqueta="Descripción"
                  value={descripcion}
                  onChangeText={setDescripcion}
                  placeholder={rol === 'ARTISTA' ? 'Cuenta tu propuesta musical' : 'Describe tu servicio y experiencia'}
                  multiline
                  numberOfLines={3}
                />
                <CampoTexto
                  etiqueta="Tarifa base (COP)"
                  value={tarifa}
                  onChangeText={setTarifa}
                  placeholder="450000"
                  keyboardType="numeric"
                />
              </>
            )}

            {!!error && <Text style={estilos.error}>{error}</Text>}

            <Boton
              titulo="Crear cuenta"
              onPress={enviar}
              cargando={cargando}
              deshabilitado={!datosBasicosCompletos || !perfilCompleto}
            />
          </View>
        )}

        <Pressable onPress={() => router.replace('/(auth)/login')} hitSlop={8}>
          <Text style={estilos.pie}>
            ¿Ya tienes cuenta? <Text style={estilos.enlace}>Inicia sesión</Text>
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
    gap: espaciado.l,
  },
  volver: {
    ...tipografia.cuerpo,
    color: colores.crema,
  },
  encabezado: {
    gap: espaciado.s,
  },
  roles: {
    gap: espaciado.m,
  },
  rolTitulo: {
    ...tipografia.subtitulo,
    marginBottom: espaciado.xs,
  },
  formulario: {
    gap: espaciado.m,
  },
  etiquetaGrupo: {
    ...tipografia.secundario,
    color: colores.crema,
  },
  chips: {
    flexDirection: 'row',
    gap: espaciado.s,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
    textAlign: 'center',
  },
  pie: {
    ...tipografia.secundario,
    textAlign: 'center',
    paddingBottom: espaciado.l,
  },
  enlace: {
    color: colores.acento,
    fontWeight: '600',
  },
});
