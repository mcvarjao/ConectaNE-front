import { MapPin } from 'lucide-react';
import { TIPOS } from '../constants/perfis';
import { tempoRelativo } from '../utils/formatadores';
import AvatarIniciais from './AvatarIniciais';

const CHIPS = {
  PENDENTE: 'bg-accent-50 text-accent-700',
  ACEITA: 'bg-green-50 text-green-800',
  RECUSADA: 'bg-slate-100 text-slate-600',
};

/** Linha de uma conexão (recebida, enviada ou conectada). `acoes` são os botões à direita. */
export default function ConexaoItem({ perfil, chip, chipStatus, quando, mensagem, acoes }) {
  return (
    <li className="border border-slate-200 rounded-2xl p-4 bg-white flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3 min-w-0">
        <AvatarIniciais nome={perfil.nome} tipo={perfil.tipo} foto={perfil.foto} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-bold text-sm text-primary-600">{perfil.nome}</h3>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
              {TIPOS[perfil.tipo].rotulo}
            </span>
            {chip && (
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${CHIPS[chipStatus]}`}>{chip}</span>
            )}
          </div>
          <p className="text-xs text-slate-500">{perfil.subtitulo}</p>
          {mensagem && (
            <p className="text-sm text-slate-700 mt-2 bg-slate-50 rounded-xl px-3 py-2">“{mensagem}”</p>
          )}
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
            <MapPin size={12} aria-hidden="true" />
            {perfil.cidade}, {perfil.estado}
            <span aria-hidden="true">·</span>
            {quando && tempoRelativo(quando)}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 shrink-0">{acoes}</div>
    </li>
  );
}