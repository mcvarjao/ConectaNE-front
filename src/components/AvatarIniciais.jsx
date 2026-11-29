import { obterIniciais } from '../utils/iniciais';

const CORES = {
  STARTUP: 'bg-accent-100 text-accent-700',
  INVESTIDOR: 'bg-primary-100 text-primary-600',
  MENTOR: 'bg-highlight/25 text-primary-700',
};

/** Mostra a foto/logo quando existir; caso contrário, as iniciais. */
export default function AvatarIniciais({ nome, tipo, foto, tamanho = 'w-11 h-11 text-sm' }) {
  return (
    <div
      aria-hidden="true"
      className={`${tamanho} ${CORES[tipo] ?? CORES.STARTUP} rounded-xl font-extrabold flex items-center justify-center shrink-0 overflow-hidden`}
    >
      {foto ? <img src={foto} alt="" className="w-full h-full object-cover" /> : obterIniciais(nome)}
    </div>
  );
}