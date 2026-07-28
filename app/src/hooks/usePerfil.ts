/** Detalle de un perfil (artista o proveedor de logística) con sus reseñas. */
import { useEffect, useState } from 'react';

import { api, ApiError } from '@/services/api';
import type { Calificacion, Usuario } from '@/types';

export function usePerfil(usuarioId: number) {
  const [perfil, setPerfil] = useState<Usuario | null>(null);
  const [reseñas, setReseñas] = useState<Calificacion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vigente = true;
    Promise.all([api.perfil(usuarioId), api.calificacionesDeUsuario(usuarioId)])
      .then(([datos, calificaciones]) => {
        if (!vigente) return;
        setPerfil(datos);
        setReseñas(calificaciones);
      })
      .catch((e) => vigente && setError(e instanceof ApiError ? e.message : 'No se pudo cargar el perfil'))
      .finally(() => vigente && setCargando(false));
    return () => {
      vigente = false;
    };
  }, [usuarioId]);

  return { perfil, reseñas, cargando, error };
}
