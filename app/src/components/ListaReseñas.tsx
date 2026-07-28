import { StyleSheet, Text, View } from 'react-native';

import { Estrellas } from '@/components/Estrellas';
import { Tarjeta } from '@/components/Tarjeta';
import { colores, espaciado, tipografia } from '@/theme';
import type { Calificacion } from '@/types';

interface Props {
  reseñas: Calificacion[];
  titulo?: string;
}

export function ListaReseñas({ reseñas, titulo = 'Calificaciones' }: Props) {
  if (reseñas.length === 0) return null;

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>
        {titulo} ({reseñas.length})
      </Text>
      {reseñas.map((r) => (
        <Tarjeta key={r.id}>
          <View style={estilos.encabezado}>
            <Text style={estilos.autor} numberOfLines={1}>
              {r.autor_nombre}
            </Text>
            <Estrellas valor={r.estrellas} tamano={14} />
          </View>
          <Text style={estilos.evento} numberOfLines={1}>
            {r.evento_nombre}
          </Text>
          {!!r.comentario && <Text style={estilos.comentario}>“{r.comentario}”</Text>}
        </Tarjeta>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.s,
  },
  titulo: {
    ...tipografia.subtitulo,
    fontSize: 16,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaciado.s,
  },
  autor: {
    ...tipografia.cuerpo,
    fontWeight: '600',
    flex: 1,
  },
  evento: {
    ...tipografia.secundario,
    fontSize: 13,
    marginTop: 2,
  },
  comentario: {
    ...tipografia.secundario,
    color: colores.texto,
    fontStyle: 'italic',
    marginTop: espaciado.s,
    lineHeight: 20,
  },
});
