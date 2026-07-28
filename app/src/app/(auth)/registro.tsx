import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { BotonVolver } from '@/components/BotonVolver';
import { CampoMoneda } from '@/components/CampoMoneda';
import { CampoTexto } from '@/components/CampoTexto';
import { Chip } from '@/components/Chip';
import { Pantalla } from '@/components/Pantalla';
import { Tarjeta } from '@/components/Tarjeta';
import { useAuth } from '@/hooks/useAuth';
import { colores, espaciado, radios, tipografia } from '@/theme';
import type { Rol, TipoArtista, TipoServicio } from '@/types';
import { ETIQUETA_SERVICIO } from '@/utils/formato';

const ROLES: { rol: Rol; icono: keyof typeof Ionicons.glyphMap; titulo: string; descripcion: string }[] = [
  { rol: 'CLIENTE', icono: 'calendar-outline', titulo: 'Cliente', descripcion: 'Buscas y contratas artistas para tus eventos' },
  { rol: 'ARTISTA', icono: 'musical-notes-outline', titulo: 'Artista', descripcion: 'Tocas en eventos y necesitas quien te contrate' },
  { rol: 'LOGISTICA', icono: 'build-outline', titulo: 'Logística', descripcion: 'Ofreces sonido, transporte o alquiler de equipos' },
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
  const [servicios, setServicios] = useState<TipoServicio[]>([]);
  // Compartidos entre perfiles
  const [descripcion, setDescripcion] = useState('');
  const [tarifa, setTarifa] = useState(''); // solo dígitos; se muestra formateada

  const escribir = (setter: (v: string) => void) => (valor: string) => {
    setError(null);
    setter(valor);
  };

  const rolElegido = ROLES.find((r) => r.rol === rol);

  const datosBasicosCompletos =
    !!rol && nombre.trim() && email.trim() && password.length >= 4 && ciudad.trim();
  const perfilCompleto =
    rol === 'CLIENTE' ||
    (rol === 'ARTISTA' && generos.trim() && descripcion.trim() && tarifa.length > 0) ||
    (rol === 'LOGISTICA' && servicios.length > 0 && descripcion.trim() && tarifa.length > 0);

  const enviar = () => {
    if (!rol) return;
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
          tarifa_base: Number(tarifa),
        },
      }),
      ...(rol === 'LOGISTICA' && {
        perfil_logistica: {
          servicios,
          descripcion: descripcion.trim(),
          tarifa_base: Number(tarifa),
        },
      }),
    });
  };

  return (
    <Pantalla scroll>
      <BotonVolver />

      <View style={estilos.encabezado}>
        <Text style={tipografia.titulo}>Crea tu cuenta</Text>
        <Text style={tipografia.secundario}>
          {rol ? 'Completa tus datos y listo' : '¿Cómo vas a usar Tarima?'}
        </Text>
      </View>

      {!rol ? (
        <View style={estilos.roles}>
          {ROLES.map(({ rol: r, icono, titulo, descripcion: desc }) => (
            <Tarjeta key={r} onPress={() => setRol(r)}>
              <View style={estilos.rolFila}>
                <View style={estilos.rolIcono}>
                  <Ionicons name={icono} size={22} color={colores.acento} />
                </View>
                <View style={estilos.rolTexto}>
                  <Text style={estilos.rolTitulo}>{titulo}</Text>
                  <Text style={tipografia.secundario}>{desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colores.textoSuave} />
              </View>
            </Tarjeta>
          ))}
        </View>
      ) : (
        <>
          {/* Rol elegido, colapsado: una fila con opción de cambiar */}
          <Tarjeta seleccionada onPress={() => setRol(null)}>
            <View style={estilos.rolFila}>
              <View style={estilos.rolIcono}>
                <Ionicons name={rolElegido!.icono} size={22} color={colores.acento} />
              </View>
              <View style={estilos.rolTexto}>
                <Text style={estilos.rolTitulo}>{rolElegido!.titulo}</Text>
              </View>
              <Text style={estilos.cambiar}>Cambiar</Text>
            </View>
          </Tarjeta>

          <View style={estilos.formulario}>
            <CampoTexto
              etiqueta="Nombre"
              value={nombre}
              onChangeText={escribir(setNombre)}
              placeholder={rol === 'ARTISTA' ? 'Tu nombre artístico' : 'Tu nombre'}
            />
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
              placeholder="Mínimo 4 letras o números"
              secureTextEntry
              autoComplete="new-password"
            />
            <CampoTexto
              etiqueta="Ciudad"
              value={ciudad}
              onChangeText={escribir(setCiudad)}
              placeholder="Medellín"
            />

            {rol === 'ARTISTA' && (
              <>
                <Text style={estilos.etiquetaGrupo}>Tipo</Text>
                <View style={estilos.chips}>
                  {TIPOS_ARTISTA.map((t) => (
                    <Chip
                      key={t}
                      texto={t === 'SOLISTA' ? 'Solista' : 'Banda'}
                      activo={tipoArtista === t}
                      onPress={() => setTipoArtista(t)}
                    />
                  ))}
                </View>
                <CampoTexto
                  etiqueta="Géneros musicales"
                  value={generos}
                  onChangeText={escribir(setGeneros)}
                  placeholder="rock, pop, acústico"
                  autoCapitalize="none"
                />
              </>
            )}

            {rol === 'LOGISTICA' && (
              <>
                <Text style={estilos.etiquetaGrupo}>
                  Servicios que ofreces (puedes elegir varios)
                </Text>
                <View style={estilos.chips}>
                  {TIPOS_SERVICIO.map((t) => (
                    <Chip
                      key={t}
                      texto={ETIQUETA_SERVICIO[t]}
                      activo={servicios.includes(t)}
                      onPress={() => {
                        setError(null);
                        setServicios((previos) =>
                          previos.includes(t) ? previos.filter((s) => s !== t) : [...previos, t]
                        );
                      }}
                    />
                  ))}
                </View>
              </>
            )}

            {rol !== 'CLIENTE' && (
              <>
                <CampoTexto
                  etiqueta={rol === 'ARTISTA' ? 'Cuéntanos de tu música' : 'Cuéntanos de tu servicio'}
                  value={descripcion}
                  onChangeText={escribir(setDescripcion)}
                  placeholder={
                    rol === 'ARTISTA'
                      ? 'Qué tocas, para qué eventos, cuántos son…'
                      : 'Qué equipos tienes, cuánta experiencia, qué incluye…'
                  }
                  multiline
                  numberOfLines={3}
                />
                <CampoMoneda
                  etiqueta="¿Cuánto cobras por evento?"
                  valor={tarifa}
                  onCambiar={(digitos) => {
                    setError(null);
                    setTarifa(digitos);
                  }}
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
        </>
      )}

      <Pressable
        accessibilityRole="link"
        onPress={() => router.replace('/(auth)/login')}
        style={estilos.pieBoton}>
        <Text style={estilos.pie}>
          ¿Ya tienes cuenta? <Text style={estilos.enlace}>Inicia sesión</Text>
        </Text>
      </Pressable>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    gap: espaciado.s,
  },
  roles: {
    gap: espaciado.m,
  },
  rolFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
  },
  rolIcono: {
    width: 44,
    height: 44,
    borderRadius: radios.m,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rolTexto: {
    flex: 1,
    gap: 2,
  },
  rolTitulo: {
    ...tipografia.subtitulo,
  },
  cambiar: {
    ...tipografia.secundario,
    color: colores.acento,
    fontWeight: '600',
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
    flexWrap: 'wrap',
    gap: espaciado.s,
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
