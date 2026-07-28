/** Altura real del teclado. En Android con edge-to-edge (SDK 54) la ventana no
 * se redimensiona, así que hay que medirla a mano en vez de confiar en el sistema. */
import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

export function useAlturaTeclado(): number {
  const [altura, setAltura] = useState(0);

  useEffect(() => {
    const eventoMostrar = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const eventoOcultar = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const mostrar = Keyboard.addListener(eventoMostrar, (e) =>
      setAltura(e.endCoordinates.height)
    );
    const ocultar = Keyboard.addListener(eventoOcultar, () => setAltura(0));

    return () => {
      mostrar.remove();
      ocultar.remove();
    };
  }, []);

  return altura;
}
