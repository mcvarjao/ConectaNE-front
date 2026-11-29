import { Check, Handshake, UserCheck } from 'lucide-react';
import { useConexoes } from '../context/ConexoesContext';

const base =
  'flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2';

/** Botão de conexão (RF06). Muda conforme a situação com o perfil: nenhuma, enviada, recebida ou conectados. */
export default function BotaoConexao({ perfil, className = '' }) {
  const { statusCom, solicitar, cancelar, responder } = useConexoes();
  const status = statusCom(perfil.id);

  if (status === 'CONECTADO') {
    return (
      <span className={`${base} bg-green-50 text-green-800 border border-green-200 ${className}`}>
        <UserCheck size={14} aria-hidden="true" />
        Conectados
      </span>
    );
  }

  if (status === 'RECUSADA') {
    return (
      <span className={`${base} bg-slate-100 text-slate-500 ${className}`}>Interesse não aceito</span>
    );
  }

  if (status === 'RECEBIDA') {
    return (
      <button
        type="button"
        onClick={() => responder(perfil.id, 'ACEITA')}
        aria-label={`Aceitar interesse de ${perfil.nome}`}
        className={`${base} bg-primary-600 text-white hover:bg-primary-700 shadow-sm ${className}`}
      >
        <Check size={14} aria-hidden="true" />
        Aceitar interesse
      </button>
    );
  }

  const enviada = status === 'ENVIADA';
  return (
    <button
      type="button"
      aria-pressed={enviada}
      title={enviada ? 'Clique para cancelar o interesse' : undefined}
      aria-label={enviada ? `Cancelar interesse em ${perfil.nome}` : `Tenho interesse em ${perfil.nome}`}
      onClick={() => (enviada ? cancelar(perfil.id) : solicitar(perfil.id))}
      className={`${base} ${
        enviada
          ? 'bg-accent-50 text-accent-700 border border-accent-100 hover:bg-accent-100'
          : 'bg-accent-600 text-white hover:bg-accent-700 shadow-sm'
      } ${className}`}
    >
      {enviada ? <Check size={14} aria-hidden="true" /> : <Handshake size={14} aria-hidden="true" />}
      {enviada ? 'Interesse enviado' : 'Tenho interesse'}
    </button>
  );
}