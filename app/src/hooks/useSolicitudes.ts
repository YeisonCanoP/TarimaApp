/** Solicitudes del usuario (enviadas y recibidas) y respuesta del receptor. */
import { useCallback, useEffect, useState } from 'react';

import { api, ApiError } from '@/services/api';
import type { AccionSolicitud, Solicitud } from '@/types';

export function useSolicitudes(usuarioId: number) {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [cargando, setCargando] = useState(true);
  const [refrescando, setRefrescando] = useState(false);
  const [respondiendoId, setRespondiendoId] = useState<number | null>(null);
  const [errorAccion, setErrorAccion] = useState<{ id: number; mensaje: string } | null>(null);

  const cargar = useCallback(async () => {
    try {
      setSolicitudes(await api.solicitudesDeUsuario(usuarioId));
    } catch {
      // silencio: la lista simplemente queda vacía y el estado vacío lo comunica
    }
  }, [usuarioId]);

  useEffect(() => {
    cargar().finally(() => setCargando(false));
  }, [cargar]);

  const refrescar = async () => {
    setRefrescando(true);
    await cargar();
    setRefrescando(false);
  };

  const responder = async (solicitudId: number, accion: AccionSolicitud, monto?: number) => {
    setErrorAccion(null);
    setRespondiendoId(solicitudId);
    try {
      const actualizada = await api.responderSolicitud(solicitudId, usuarioId, accion, monto);
      setSolicitudes((previas) => previas.map((s) => (s.id === actualizada.id ? actualizada : s)));
    } catch (e) {
      setErrorAccion({
        id: solicitudId,
        mensaje: e instanceof ApiError ? e.message : 'No se pudo responder la solicitud',
      });
    } finally {
      setRespondiendoId(null);
    }
  };

  return { solicitudes, cargando, refrescando, refrescar, responder, respondiendoId, errorAccion };
}
