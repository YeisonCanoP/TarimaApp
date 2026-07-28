import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Boton } from '@/components/Boton';
import { BotonVolver } from '@/components/BotonVolver';
import { CampoTexto } from '@/components/CampoTexto';
import { EstadoVacio } from '@/components/EstadoVacio';
import { Estrellas } from '@/components/Estrellas';
import { Pantalla } from '@/components/Pantalla';
import { Tarjeta } from '@/components/Tarjeta';
import { useCalificar } from '@/hooks/useCalificar';
import { colores, espaciado, tipografia } from '@/theme';
import { formatearFecha } from '@/utils/formato';

const LEYENDA = ['', 'Muy mal', 'Regular', 'Bien', 'Muy bien', 'Excelente'];

export default function Calificar() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { solicitud, contraparte, cargando, enviar, enviando, error } = useCalificar(Number(id));
  const [estrellas, setEstrellas] = useState(0);
  const [comentario, setComentario] = useState('');

  if (cargando) {
    return (
      <Pantalla>
        <BotonVolver />
        <ActivityIndicator color={colores.primario} style={{ marginTop: espaciado.xl }} />
      </Pantalla>
    );
  }

  if (!solicitud || !contraparte) {
    return (
      <Pantalla>
        <BotonVolver />
        <EstadoVacio
          icono="alert-circle-outline"
          titulo="No se pudo cargar"
          texto="Esta solicitud ya no está disponible."
        />
      </Pantalla>
    );
  }

  return (
    <Pantalla scroll>
      <BotonVolver />

      <View style={estilos.encabezado}>
        <Text style={tipografia.titulo}>¿Cómo te fue?</Text>
        <Text style={tipografia.secundario}>
          Tu calificación ayuda a otros a contratar con confianza
        </Text>
      </View>

      <Tarjeta>
        <View style={estilos.contraparte}>
          <Avatar nombre={contraparte.nombre} tamano={48} />
          <View style={estilos.contraparteTexto}>
            <Text style={estilos.nombre}>{contraparte.nombre}</Text>
            <Text style={tipografia.secundario} numberOfLines={1}>
              {solicitud.evento.nombre} · {formatearFecha(solicitud.evento.fecha)}
            </Text>
          </View>
        </View>
      </Tarjeta>

      <View style={estilos.calificacion}>
        <Estrellas valor={estrellas} tamano={44} onCambiar={setEstrellas} />
        <Text style={estilos.leyenda}>
          {estrellas > 0 ? LEYENDA[estrellas] : 'Toca las estrellas para calificar'}
        </Text>
      </View>

      <CampoTexto
        etiqueta="Comentario (opcional)"
        value={comentario}
        onChangeText={setComentario}
        placeholder="Cuenta cómo fue la experiencia…"
        multiline
        numberOfLines={4}
      />

      {!!error && <Text style={estilos.error}>{error}</Text>}

      <Boton
        titulo="Enviar calificación"
        onPress={() => enviar(estrellas, comentario)}
        cargando={enviando}
        deshabilitado={estrellas === 0}
      />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    gap: espaciado.xs,
  },
  contraparte: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
  },
  contraparteTexto: {
    flex: 1,
    gap: 2,
  },
  nombre: {
    ...tipografia.subtitulo,
    fontSize: 17,
  },
  calificacion: {
    alignItems: 'center',
    gap: espaciado.m,
    paddingVertical: espaciado.m,
  },
  leyenda: {
    ...tipografia.subtitulo,
    fontSize: 16,
    color: colores.crema,
  },
  error: {
    ...tipografia.secundario,
    color: colores.error,
    textAlign: 'center',
  },
});
