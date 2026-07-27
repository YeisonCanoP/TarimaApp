/** Sesión del demo: el usuario logueado, persistido en AsyncStorage. Sin tokens. */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import type { Usuario } from '@/types';

const CLAVE_SESION = 'tarima.sesion';

interface ContextoSesion {
  usuario: Usuario | null;
  cargando: boolean;
  iniciarSesion: (usuario: Usuario) => Promise<void>;
  cerrarSesion: () => Promise<void>;
}

const Contexto = createContext<ContextoSesion | null>(null);

export function SesionProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(CLAVE_SESION)
      .then((guardado) => {
        if (guardado) setUsuario(JSON.parse(guardado));
      })
      .finally(() => setCargando(false));
  }, []);

  const iniciarSesion = async (nuevo: Usuario) => {
    setUsuario(nuevo);
    await AsyncStorage.setItem(CLAVE_SESION, JSON.stringify(nuevo));
  };

  const cerrarSesion = async () => {
    setUsuario(null);
    await AsyncStorage.removeItem(CLAVE_SESION);
  };

  return (
    <Contexto.Provider value={{ usuario, cargando, iniciarSesion, cerrarSesion }}>
      {children}
    </Contexto.Provider>
  );
}

export function useSesion(): ContextoSesion {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useSesion debe usarse dentro de SesionProvider');
  return contexto;
}
