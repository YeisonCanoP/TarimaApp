export interface PropsCampoFecha {
  etiqueta: string;
  /** Fecha en ISO yyyy-mm-dd, o cadena vacía si aún no se elige */
  value: string;
  onChange: (iso: string) => void;
  /** Por defecto no deja elegir fechas pasadas */
  minima?: Date;
}
