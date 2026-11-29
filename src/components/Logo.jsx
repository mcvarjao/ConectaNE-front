import logoCompleta from '../assets/logo.png';
import logoSimbolo from '../assets/logo-mark.png';

/** variant="completa": símbolo + nome + slogan. variant="simbolo": só o símbolo. */
export default function Logo({ variant = 'completa', className = '' }) {
  return (
    <img
      src={variant === 'simbolo' ? logoSimbolo : logoCompleta}
      alt="ConectaNE: startups do Nordeste, investimentos sem fronteiras"
      className={className}
    />
  );
}