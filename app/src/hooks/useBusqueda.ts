/** Búsqueda con debounce: artistas (rol CLIENTE) o logística (rol ARTISTA). */
import { useEffect, useState } from 'react';

import { api, ApiError } from '@/services/api';
import type { ArtistaResultado, LogisticaResultado, Rol } from '@/types';

export interface FiltrosBusqueda {
  q: string;
  genero: string | null;
  tipoServicio: string | null;
}

const FILTROS_INICIALES: FiltrosBusqueda = { q: '', genero: null, tipoServicio: null };

export function useBusqueda(rol: Rol) {
  const [filtros, setFiltros] = useState<FiltrosBusqueda>(FILTROS_INICIALES);
  const [artistas, setArtistas] = useState<ArtistaResultado[]>([]);
  const [logistica, setLogistica] = useState<LogisticaResultado[]>([]);
  const [cargando, setCargando] = useState(true);
  // Solo la primera búsqueda muestra el indicador a pantalla completa: al teclear
  // se mantienen los resultados anteriores para que la lista no parpadee
  const [primeraCarga, setPrimeraCarga] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vigente = true;
    setCargando(true);
    const temporizador = setTimeout(async () => {
      try {
        setError(null);
        if (rol === 'ARTISTA') {
          const datos = await api.buscarLogistica({
            q: filtros.q || undefined,
            tipo_servicio: filtros.tipoServicio ?? undefined,
          });
          if (vigente) setLogistica(datos);
        } else {
          const datos = await api.buscarArtistas({
            q: filtros.q || undefined,
            genero: filtros.genero ?? undefined,
          });
          if (vigente) setArtistas(datos);
        }
      } catch (e) {
        if (vigente) setError(e instanceof ApiError ? e.message : 'Ocurrió un error inesperado');
      } finally {
        if (vigente) {
          setCargando(false);
          setPrimeraCarga(false);
        }
      }
    }, 300);

    return () => {
      vigente = false;
      clearTimeout(temporizador);
    };
  }, [rol, filtros]);

  return { filtros, setFiltros, artistas, logistica, cargando, primeraCarga, error };
}
