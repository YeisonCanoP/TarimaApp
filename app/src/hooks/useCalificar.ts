/** Calificación de una solicitud completada: carga la contraparte y envía la reseña. */
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { useSesion } from '@/context/sesion';
import { api, ApiError } from '@/services/api';
import type { Solicitud } from '@/types';

export function useCalificar(solicitudId: number) {
  const router = useRouter();
  const { usuario } = useSesion();
  const [solicitud, setSolicitud] = useState<Solicitud | null>(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!usuario) return;
    api
      .solicitudesDeUsuario(usuario.id)
      .then((todas) => setSolicitud(todas.find((s) => s.id === solicitudId) ?? null))
      .catch(() => setError('No se pudo cargar la solicitud'))
      .finally(() => setCargando(false));
  }, [usuario, solicitudId]);

  const contraparte = !usuario || !solicitud
    ? null
    : solicitud.receptor.id === usuario.id
      ? solicitud.emisor
      : solicitud.receptor;

  const enviar = async (estrellas: number, comentario: string) => {
    if (!usuario) return;
    setError(null);
    setEnviando(true);
    try {
      await api.calificar({
        solicitud_id: solicitudId,
        autor_id: usuario.id,
        estrellas,
        comentario: comentario.trim() || undefined,
      });
      router.replace('/(main)?calificado=1');
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'No se pudo enviar la calificación');
    } finally {
      setEnviando(false);
    }
  };

  return { solicitud, contraparte, cargando, enviar, enviando, error };
}
