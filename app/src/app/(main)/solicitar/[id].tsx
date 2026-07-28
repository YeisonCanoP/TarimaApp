import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { BotonVolver } from '@/components/BotonVolver';
import { CampoTexto } from '@/components/CampoTexto';
import { Chip } from '@/components/Chip';
import { EstadoVacio } from '@/components/EstadoVacio';
import { Pantalla } from '@/components/Pantalla';
import { Tarjeta } from '@/components/Tarjeta';
import { usePerfil } from '@/hooks/usePerfil';
import { useSolicitar } from '@/hooks/useSolicitar';
import { colores, espaciado, tipografia } from '@/theme';
import type { TipoEvento } from '@/types';
import { formatearFecha, formatearMiles } from '@/utils/formato';

export default function Solicitar() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const receptorId = Number(id);
  const { perfil } = usePerfil(receptorId);
  const { rol, eventos, cargandoEventos, enviar, enviando, error, setError } =
    useSolicitar(receptorId);

  const [eventoId, setEventoId] = useState<number | null>(null);
  const [crearNuevo, setCrearNuevo] = useState(false);
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [lugar, setLugar] = useState('');
  const [tipo, setTipo] = useState<TipoEvento>('PRIVADO');
  const [monto, setMonto] = useState('');
  const [mensaje, setMensaje] = useState('');

  const esCliente = rol === 'CLIENTE';
  const nuevoValido = nombre.trim() && fecha.trim() && lugar.trim();
  const listoParaEnviar = crearNuevo ? !!nuevoValido : eventoId != null;

  if (cargandoEventos) {
    return (
      <Pantalla>
        <BotonVolver />
        <ActivityIndicator color={colores.primario} style={{ marginTop: espaciado.xl }} />
      </Pantalla>
    );
  }

  // Artista sin eventos aceptados: la regla 3 no le permite coordinar logística aún
  if (!esCliente && eventos.length === 0) {
    return (
      <Pantalla>
        <BotonVolver />
        <EstadoVacio
          icono="calendar-outline"
          titulo="Aún no tienes eventos"
          texto="Solo puedes coordinar logística en eventos donde tu participación ya fue aceptada."
        />
      </Pantalla>
    );
  }

  return (
    <Pantalla scroll>
      <BotonVolver />

      <View style={estilos.encabezado}>
        <Text style={tipografia.titulo}>Enviar solicitud</Text>
        {!!perfil && <Text style={tipografia.secundario}>Para {perfil.nombre}</Text>}
      </View>

      <Text style={estilos.seccion}>{esCliente ? '¿Para qué evento?' : 'Elige el evento'}</Text>

      <View style={estilos.eventos}>
        {eventos.map((e) => (
          <Tarjeta
            key={e.id}
            seleccionada={!crearNuevo && eventoId === e.id}
            onPress={() => {
              setEventoId(e.id);
              setCrearNuevo(false);
              setError(null);
            }}>
            <Text style={estilos.eventoNombre}>{e.nombre}</Text>
            <Text style={tipografia.secundario}>
              {formatearFecha(e.fecha)} · {e.lugar}
            </Text>
          </Tarjeta>
        ))}

        {esCliente && (
          <Tarjeta
            seleccionada={crearNuevo}
            onPress={() => {
              setCrearNuevo(true);
              setEventoId(null);
              setError(null);
            }}>
            <Text style={estilos.eventoNombre}>+ Nuevo evento</Text>
            <Text style={tipografia.secundario}>Crea el evento para esta solicitud</Text>
          </Tarjeta>
        )}
      </View>

      {crearNuevo && (
        <View style={estilos.formulario}>
          <CampoTexto
            etiqueta="Nombre del evento"
            value={nombre}
            onChangeText={setNombre}
            placeholder="Boda, cumpleaños, evento del bar…"
          />
          <CampoTexto
            etiqueta="Fecha (AAAA-MM-DD)"
            value={fecha}
            onChangeText={setFecha}
            placeholder="2026-09-15"
            autoCapitalize="none"
          />
          <CampoTexto
            etiqueta="Lugar"
            value={lugar}
            onChangeText={setLugar}
            placeholder="Dirección o nombre del lugar"
          />
          <Text style={estilos.etiquetaGrupo}>Tipo de evento</Text>
          <View style={estilos.chips}>
            <Chip texto="Privado" activo={tipo === 'PRIVADO'} onPress={() => setTipo('PRIVADO')} />
            <Chip texto="Público" activo={tipo === 'PUBLICO'} onPress={() => setTipo('PUBLICO')} />
          </View>
        </View>
      )}

      <View style={estilos.formulario}>
        <CampoTexto
          etiqueta="Monto ofrecido (COP, opcional)"
          value={formatearMiles(monto)}
          onChangeText={(v) => setMonto(v.replace(/\D/g, ''))}
          placeholder="450.000"
          keyboardType="numeric"
        />
        <CampoTexto
          etiqueta="Mensaje (opcional)"
          value={mensaje}
          onChangeText={setMensaje}
          placeholder="Cuéntale de qué se trata tu evento…"
          multiline
          numberOfLines={3}
        />
      </View>

      {!!error && <Text style={estilos.error}>{error}</Text>}

      <Boton
        titulo="Enviar solicitud"
        onPress={() =>
          enviar({
            eventoId: crearNuevo ? null : eventoId,
            nuevoEvento: crearNuevo ? { nombre: nombre.trim(), fecha: fecha.trim(), lugar: lugar.trim(), tipo } : null,
            monto,
            mensaje,
          })
        }
        cargando={enviando}
        deshabilitado={!listoParaEnviar}
      />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: {
    gap: espaciado.xs,
  },
  seccion: {
    ...tipografia.subtitulo,
    fontSize: 16,
  },
  eventos: {
    gap: espaciado.s,
  },
  eventoNombre: {
    ...tipografia.cuerpo,
    fontWeight: '600',
    marginBottom: 2,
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
});
