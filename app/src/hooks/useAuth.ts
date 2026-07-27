/** Lógica de autenticación: las pantallas solo componen, esto habla con la API y la sesión. */
import { useState } from 'react';

import { useSesion } from '@/context/sesion';
import { api, ApiError, type DatosRegistro } from '@/services/api';

export function useAuth() {
  const { iniciarSesion } = useSesion();
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ejecutar(peticion: () => Promise<Parameters<typeof iniciarSesion>[0]>) {
    setError(null);
    setCargando(true);
    try {
      const usuario = await peticion();
      await iniciarSesion(usuario);
      // La redirección al home la hace el layout (auth) al detectar sesión
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Ocurrió un error inesperado');
    } finally {
      setCargando(false);
    }
  }

  const login = (email: string, password: string) => ejecutar(() => api.login(email.trim(), password));

  const registrar = (datos: DatosRegistro) =>
    ejecutar(() => api.registro({ ...datos, email: datos.email.trim() }));

  return { login, registrar, cargando, error, setError };
}
