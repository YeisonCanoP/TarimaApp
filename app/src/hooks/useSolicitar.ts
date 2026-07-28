/** Envío de una solicitud: el cliente elige o crea un evento; el artista
 * elige uno de los eventos donde su participación ya fue aceptada (regla 3). */
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { useSesion } from '@/context/sesion';
import { api, ApiError } from '@/services/api';
import type { Evento, EventoResumen, TipoEvento } from '@/types';

export interface NuevoEvento {
  nombre: string;
  fecha: string;
  lugar: string;
  tipo: TipoEvento;
}

export function useSolicitar(receptorId: number) {
  const router = useRouter();
  const { usuario } = useSesion();
  const [eventos, setEventos] = useState<EventoResumen[]>([]);
  const [cargandoEventos, setCargandoEventos] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!usuario) return;
    const cargar = async () => {
      if (usuario.rol === 'CLIENTE') {
        const propios: Evento[] = await api.eventosDeCliente(usuario.id);
        setEventos(propios.map(({ id, nombre, fecha, lugar }) => ({ id, nombre, fecha, lugar })));
      } else {
        // Artista: eventos con solicitud ACEPTADA donde él es el receptor
        const solicitudes = await api.solicitudesDeUsuario(usuario.id);
        const aceptados = solicitudes
          .filter((s) => s.estado === 'ACEPTADA' && s.receptor.id === usuario.id)
          .map((s) => s.evento);
        const unicos = [...new Map(aceptados.map((e) => [e.id, e])).values()];
        setEventos(unicos);
      }
    };
    cargar()
      .catch(() => setError('No se pudieron cargar tus eventos'))
      .finally(() => setCargandoEventos(false));
  }, [usuario]);

  const enviar = async (opciones: {
    eventoId: number | null;
    nuevoEvento: NuevoEvento | null;
    monto: string;
    mensaje: string;
  }) => {
    if (!usuario) return;
    setError(null);

    let eventoId = opciones.eventoId;
    if (eventoId == null && opciones.nuevoEvento) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(opciones.nuevoEvento.fecha)) {
        setError('La fecha debe tener el formato AAAA-MM-DD, por ejemplo 2026-09-15');
        return;
      }
    } else if (eventoId == null) {
      setError('Elige un evento o crea uno nuevo');
      return;
    }

    setEnviando(true);
    try {
      if (eventoId == null && opciones.nuevoEvento) {
        const creado = await api.crearEvento({ cliente_id: usuario.id, ...opciones.nuevoEvento });
        eventoId = creado.id;
      }
      await api.crearSolicitud({
        evento_id: eventoId!,
        emisor_id: usuario.id,
        receptor_id: receptorId,
        monto: opciones.monto ? Number(opciones.monto) : undefined,
        mensaje: opciones.mensaje.trim() || undefined,
      });
      router.replace('/(main)?solicitudEnviada=1');
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'No se pudo enviar la solicitud');
    } finally {
      setEnviando(false);
    }
  };

  return { rol: usuario?.rol, eventos, cargandoEventos, enviar, enviando, error, setError };
}
