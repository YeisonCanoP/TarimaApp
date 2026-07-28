import type { EstadoSolicitud, TipoArtista, TipoServicio } from '@/types';

/** "1250000" | 1250000 → "1.250.000" (es-CO). */
export const formatearMiles = (valor: string | number) => {
  const digitos = String(valor).replace(/\D/g, '');
  return digitos ? Number(digitos).toLocaleString('es-CO') : '';
};

/** 450000 → "$ 450.000". */
export const formatearCOP = (valor: number) => `$ ${formatearMiles(valor)}`;

/** "2026-08-26" → "26 ago 2026". */
export const formatearFecha = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number);
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${d} ${meses[m - 1]} ${a}`;
};

export const ETIQUETA_SERVICIO: Record<TipoServicio, string> = {
  SONIDO: 'Sonido',
  TRANSPORTE: 'Transporte',
  EQUIPOS: 'Equipos',
};

export const ETIQUETA_TIPO_ARTISTA: Record<TipoArtista, string> = {
  SOLISTA: 'Solista',
  BANDA: 'Banda',
};

export const ETIQUETA_ESTADO: Record<EstadoSolicitud, string> = {
  PENDIENTE: 'Pendiente',
  ACEPTADA: 'Aceptada',
  RECHAZADA: 'Rechazada',
  COMPLETADA: 'Completada',
  CANCELADA: 'Cancelada',
};
