import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { colores, espaciado, radios, tipografia } from '@/theme';
import type { Rol } from '@/types';

const ETIQUETA_ROL: Record<Rol, string> = {
  CLIENTE: 'Cliente',
  ARTISTA: 'Artista',
  LOGISTICA: 'Logística',
};

interface Opcion {
  icono: keyof typeof Ionicons.glyphMap;
  texto: string;
  onPress: () => void;
  destructiva?: boolean;
}

interface Props {
  visible: boolean;
  onCerrar: () => void;
  nombre: string;
  rol: Rol;
  opciones: Opcion[];
}

/**
 * Panel inferior con las acciones de la cuenta.
 *
 * Es una superposición dentro de la pantalla, no un Modal: así se comporta
 * igual en móvil y en la vista web, y se cierra de forma predecible.
 */
export function MenuOpciones({ visible, onCerrar, nombre, rol, opciones }: Props) {
  if (!visible) return null;

  return (
    <View style={estilos.superposicion}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onCerrar}
        accessibilityRole="button"
        accessibilityLabel="Cerrar menú"
      />

      <View style={estilos.panel}>
        <View style={estilos.asa} />

        <View style={estilos.cuenta}>
          <Avatar nombre={nombre} tamano={44} />
          <View style={estilos.cuentaTexto}>
            <Text style={estilos.nombre} numberOfLines={1}>
              {nombre}
            </Text>
            <Text style={tipografia.secundario}>{ETIQUETA_ROL[rol]}</Text>
          </View>
        </View>

        <View style={estilos.opciones}>
          {opciones.map((opcion) => (
            <Pressable
              key={opcion.texto}
              accessibilityRole="button"
              onPress={() => {
                onCerrar();
                opcion.onPress();
              }}
              style={({ pressed }) => [estilos.opcion, pressed && estilos.opcionTocada]}>
              <Ionicons
                name={opcion.icono}
                size={20}
                color={opcion.destructiva ? colores.error : colores.acento}
              />
              <Text style={[estilos.opcionTexto, opcion.destructiva && { color: colores.error }]}>
                {opcion.texto}
              </Text>
              {!opcion.destructiva && (
                <Ionicons name="chevron-forward" size={16} color={colores.textoSuave} />
              )}
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  superposicion: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  panel: {
    backgroundColor: colores.superficie,
    borderTopLeftRadius: radios.xl,
    borderTopRightRadius: radios.xl,
    paddingHorizontal: espaciado.l,
    paddingTop: espaciado.s,
    paddingBottom: espaciado.xl,
    gap: espaciado.l,
  },
  asa: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colores.borde,
    alignSelf: 'center',
    marginBottom: espaciado.s,
  },
  cuenta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
  },
  cuentaTexto: {
    flex: 1,
    gap: 2,
  },
  nombre: {
    ...tipografia.subtitulo,
    fontSize: 17,
  },
  opciones: {
    gap: espaciado.xs,
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.m,
    minHeight: 52,
    paddingHorizontal: espaciado.m,
    borderRadius: radios.m,
  },
  opcionTocada: {
    backgroundColor: colores.superficieAlta,
  },
  opcionTexto: {
    ...tipografia.cuerpo,
    flex: 1,
  },
});
