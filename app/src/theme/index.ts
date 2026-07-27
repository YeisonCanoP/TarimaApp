/**
 * Tokens de diseño de Tarima — paleta "Sunset".
 * Ninguna pantalla escribe colores, espaciados o tamaños a mano: todo sale de aquí.
 */
export const colores = {
  primario: '#EA6113',
  primarioClaro: '#F88F22',
  acento: '#FBB931',
  crema: '#FFE3B3',

  fondo: '#1E1610',
  superficie: '#2B2119',
  borde: '#3E3226',

  texto: '#FFF8EC',
  textoSuave: '#C9B9A6',

  exito: '#7FB069',
  error: '#E4572E',
} as const;

export const espaciado = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radios = {
  s: 8,
  m: 12,
  l: 20,
  pastilla: 999,
} as const;

export const tipografia = {
  titulo: { fontSize: 28, fontWeight: '700' as const, color: colores.texto },
  subtitulo: { fontSize: 20, fontWeight: '600' as const, color: colores.texto },
  cuerpo: { fontSize: 16, fontWeight: '400' as const, color: colores.texto },
  secundario: { fontSize: 14, fontWeight: '400' as const, color: colores.textoSuave },
  boton: { fontSize: 16, fontWeight: '600' as const, color: colores.texto },
} as const;
