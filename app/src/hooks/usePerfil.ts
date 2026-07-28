/** Detalle de un perfil (artista o proveedor de logística). */
import { useEffect, useState } from 'react';

import { api, ApiError } from '@/services/api';
import type { Usuario } from '@/types';

export function usePerfil(usuarioId: number) {
  const [perfil, setPerfil] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vigente = true;
    api
      .perfil(usuarioId)
      .then((datos) => vigente && setPerfil(datos))
      .catch((e) => vigente && setError(e instanceof ApiError ? e.message : 'No se pudo cargar el perfil'))
      .finally(() => vigente && setCargando(false));
    return () => {
      vigente = false;
    };
  }, [usuarioId]);

  return { perfil, cargando, error };
}
