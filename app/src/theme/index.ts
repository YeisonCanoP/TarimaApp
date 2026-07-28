/**
 * Tokens de diseño de Tarima — paleta "Sunset".
 * Ninguna pantalla escribe colores, espaciados o tamaños a mano: todo sale de aquí.
 *
 * Sistema dark-first con niveles de superficie (fondo → superficie → superficieAlta)
 * y tipografía display (Syne) para titulares, al estilo de las apps de eventos.
 */
export const colores = {
  primario: '#EA6113',
  primarioClaro: '#F88F22',
  acento: '#FBB931',
  crema: '#FFE3B3',

  // Niveles de superficie (de más profundo a más elevado)
  fondo: '#171009',
  superficie: '#241A11',
  superficieAlta: '#332619',
  borde: '#3E3226',

  texto: '#FFF8EC',
  textoSuave: '#C9B9A6',

  exito: '#7FB069',
  error: '#E4572E',
} as const;

/** Gradiente de marca (el de la paleta Sunset). */
export const gradientes = {
  marca: ['#EA6113', '#F88F22', '#FBB931'] as const,
  marcaSuave: ['#F88F22', '#FBB931'] as const,
};

export const fuentes = {
  display: 'Syne_800ExtraBold',
  displayMedio: 'Syne_700Bold',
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
  xl: 28,
  pastilla: 999,
} as const;

export const tipografia = {
  display: {
    fontFamily: fuentes.display,
    fontSize: 36,
    lineHeight: 42,
    color: colores.texto,
  },
  titulo: {
    fontFamily: fuentes.display,
    fontSize: 26,
    lineHeight: 32,
    color: colores.texto,
  },
  subtitulo: {
    fontFamily: fuentes.displayMedio,
    fontSize: 18,
    lineHeight: 24,
    color: colores.texto,
  },
  cuerpo: { fontSize: 16, fontWeight: '400' as const, color: colores.texto },
  secundario: { fontSize: 14, fontWeight: '400' as const, color: colores.textoSuave },
  boton: { fontSize: 16, fontWeight: '700' as const, color: colores.texto },
} as const;

/** Glow cálido para elementos protagonistas sobre el fondo oscuro. */
export const sombraGlow = {
  shadowColor: colores.primario,
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.45,
  shadowRadius: 18,
  elevation: 10,
} as const;
