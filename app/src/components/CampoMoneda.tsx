import { useState } from 'react';

import { CampoTexto } from '@/components/CampoTexto';
import { formatearMiles } from '@/utils/formato';

interface Props {
  etiqueta: string;
  /** Solo dígitos, sin separadores */
  valor: string;
  onCambiar: (digitos: string) => void;
  placeholder?: string;
}

/**
 * Campo de dinero en pesos.
 *
 * Mientras se escribe muestra los dígitos tal cual: si se reformatea en cada
 * pulsación, en Android el cursor salta al final y el texto del campo se
 * desincroniza del estado. El separador de miles se aplica al salir del campo.
 */
export function CampoMoneda({ etiqueta, valor, onCambiar, placeholder = '450.000' }: Props) {
  const [enfocado, setEnfocado] = useState(false);

  return (
    <CampoTexto
      etiqueta={etiqueta}
      value={enfocado ? valor : formatearMiles(valor)}
      onChangeText={(texto) => onCambiar(texto.replace(/\D/g, ''))}
      onFocus={() => setEnfocado(true)}
      onBlur={() => setEnfocado(false)}
      placeholder={placeholder}
      keyboardType="number-pad"
      inputMode="numeric"
    />
  );
}
