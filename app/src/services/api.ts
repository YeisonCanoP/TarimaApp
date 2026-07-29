/**
 * Única puerta de la app hacia el backend.
 *
 * La dirección se deduce sola: el backend corre en el mismo computador que
 * sirve la app, así que se reutiliza la IP del servidor de Expo (la misma del
 * código QR). Al cambiar de red no hay que editar nada.
 */
import Constants from 'expo-constants';

import type {
  AccionSolicitud,
  ArtistaResultado,
  Calificacion,
  Evento,
  LogisticaResultado,
  PerfilArtista,
  PerfilLogistica,
  Rol,
  Solicitud,
  Usuario,
} from '@/types';

const PUERTO_BACKEND = 8000;

function calcularUrlBase(): string {
  // 1. Dirección explícita: sirve para apuntar a un backend ya desplegado
  const configurada = process.env.EXPO_PUBLIC_API_URL;
  if (configurada) return configurada;

  // 2. Desarrollo: misma máquina que sirve la app (hostUri = "192.168.1.5:8081")
  const anfitrion = Constants.expoConfig?.hostUri?.split(':')[0];
  if (anfitrion) return `http://${anfitrion}:${PUERTO_BACKEND}`;

  // 3. Navegador sin datos de Expo
  return `http://localhost:${PUERTO_BACKEND}`;
}

const BASE_URL = calcularUrlBase();

/** Error de negocio del backend: { error: CODIGO, mensaje: texto para el usuario }. */
export class ApiError extends Error {
  codigo: string;

  constructor(codigo: string, mensaje: string) {
    super(mensaje);
    this.codigo = codigo;
  }
}

async function request<T>(ruta: string, init?: RequestInit): Promise<T> {
  let respuesta: Response;
  try {
    respuesta = await fetch(`${BASE_URL}${ruta}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    });
  } catch {
    throw new ApiError('SIN_CONEXION', 'No se pudo conectar con el servidor');
  }

  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => null);
    if (cuerpo?.error && cuerpo?.mensaje) throw new ApiError(cuerpo.error, cuerpo.mensaje);
    throw new ApiError('ERROR_DESCONOCIDO', 'Ocurrió un error inesperado');
  }
  return respuesta.json();
}

function conFiltros(ruta: string, filtros: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor) params.append(clave, valor);
  }
  const query = params.toString();
  return query ? `${ruta}?${query}` : ruta;
}

export interface DatosRegistro {
  email: string;
  password: string;
  nombre: string;
  rol: Rol;
  ciudad: string;
  perfil_artista?: PerfilArtista;
  perfil_logistica?: PerfilLogistica;
}

export const api = {
  // Autenticación
  registro: (datos: DatosRegistro) =>
    request<Usuario>('/auth/registro', { method: 'POST', body: JSON.stringify(datos) }),
  login: (email: string, password: string) =>
    request<Usuario>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  // Búsqueda
  buscarArtistas: (filtros: { genero?: string; ciudad?: string; tipo?: string; q?: string }) =>
    request<ArtistaResultado[]>(conFiltros('/artistas', filtros)),
  buscarLogistica: (filtros: { tipo_servicio?: string; ciudad?: string; q?: string }) =>
    request<LogisticaResultado[]>(conFiltros('/logistica', filtros)),
  perfil: (usuarioId: number) => request<Usuario>(`/perfiles/${usuarioId}`),

  // Eventos
  crearEvento: (datos: Omit<Evento, 'id'>) =>
    request<Evento>('/eventos', { method: 'POST', body: JSON.stringify(datos) }),
  eventosDeCliente: (clienteId: number) => request<Evento[]>(`/eventos?cliente_id=${clienteId}`),

  // Solicitudes
  crearSolicitud: (datos: {
    evento_id: number;
    emisor_id: number;
    receptor_id: number;
    monto?: number;
    mensaje?: string;
  }) => request<Solicitud>('/solicitudes', { method: 'POST', body: JSON.stringify(datos) }),
  solicitudesDeUsuario: (usuarioId: number) =>
    request<Solicitud[]>(`/solicitudes?usuario_id=${usuarioId}`),
  responderSolicitud: (solicitudId: number, usuarioId: number, accion: AccionSolicitud, monto?: number) =>
    request<Solicitud>(`/solicitudes/${solicitudId}`, {
      method: 'PATCH',
      body: JSON.stringify({ usuario_id: usuarioId, accion, monto }),
    }),

  // Calificaciones
  calificar: (datos: {
    solicitud_id: number;
    autor_id: number;
    estrellas: number;
    comentario?: string;
  }) => request<Calificacion>('/calificaciones', { method: 'POST', body: JSON.stringify(datos) }),
  calificacionesDeUsuario: (usuarioId: number) =>
    request<Calificacion[]>(`/calificaciones?usuario_id=${usuarioId}`),
};
