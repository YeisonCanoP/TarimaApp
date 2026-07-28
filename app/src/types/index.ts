/** Tipos espejo de los schemas del backend (backend/schemas/). */

export type Rol = 'CLIENTE' | 'ARTISTA' | 'LOGISTICA';
export type TipoArtista = 'SOLISTA' | 'BANDA';
export type TipoServicio = 'SONIDO' | 'TRANSPORTE' | 'EQUIPOS';
export type TipoEvento = 'PRIVADO' | 'PUBLICO';
export type EstadoSolicitud = 'PENDIENTE' | 'ACEPTADA' | 'RECHAZADA' | 'COMPLETADA' | 'CANCELADA';
export type AccionSolicitud = 'ACEPTAR' | 'RECHAZAR' | 'CANCELAR' | 'COMPLETAR';

export interface PerfilArtista {
  id?: number;
  tipo: TipoArtista;
  generos: string;
  descripcion: string;
  tarifa_base: number;
  video_url?: string | null;
}

export interface PerfilLogistica {
  id?: number;
  servicios: TipoServicio[];
  descripcion: string;
  tarifa_base: number;
}

export interface Usuario {
  id: number;
  email: string;
  nombre: string;
  rol: Rol;
  ciudad: string;
  foto_url: string | null;
  perfil_artista?: PerfilArtista | null;
  perfil_logistica?: PerfilLogistica | null;
  calificacion: ResumenCalificacion;
}

export interface ResumenCalificacion {
  promedio: number | null;
  total: number;
}

export interface Calificacion {
  id: number;
  solicitud_id: number;
  estrellas: number;
  comentario: string | null;
  fecha_creacion: string;
  autor_nombre: string;
  evento_nombre: string;
}

export interface ArtistaResultado {
  usuario_id: number;
  nombre: string;
  ciudad: string;
  foto_url: string | null;
  tipo: TipoArtista;
  generos: string;
  tarifa_base: number;
  calificacion: ResumenCalificacion;
}

export interface LogisticaResultado {
  usuario_id: number;
  nombre: string;
  ciudad: string;
  foto_url: string | null;
  servicios: TipoServicio[];
  tarifa_base: number;
  calificacion: ResumenCalificacion;
}

export interface Evento {
  id: number;
  cliente_id: number;
  nombre: string;
  fecha: string; // ISO yyyy-mm-dd
  lugar: string;
  tipo: TipoEvento;
}

export interface UsuarioResumen {
  id: number;
  nombre: string;
  rol: Rol;
  foto_url: string | null;
}

export interface EventoResumen {
  id: number;
  nombre: string;
  fecha: string;
  lugar: string;
}

export interface Solicitud {
  id: number;
  estado: EstadoSolicitud;
  monto: number | null;
  mensaje: string | null;
  fecha_creacion: string;
  evento: EventoResumen;
  emisor: UsuarioResumen;
  receptor: UsuarioResumen;
  puede_calificar: boolean;
}
