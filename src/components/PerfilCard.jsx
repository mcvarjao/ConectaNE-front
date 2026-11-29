import { ChevronRight, MapPin } from 'lucide-react';
import { TIPOS } from '../constants/perfis';
import { formatarValor } from '../utils/formatadores';
import AvatarIniciais from './AvatarIniciais';
import BotaoConexao from './BotaoConexao';

/** Linha de informação específica de cada tipo de perfil. */
export function InfoPorTipo({ perfil }) {
  if (perfil.tipo === 'STARTUP')
    return perfil.valorBuscado ? <>Busca {formatarValor(perfil.valorBuscado)}</> : <>Valor a definir</>;
  if (perfil.tipo === 'INVESTIDOR')
    return perfil.ticketMin && perfil.ticketMax
      ? <>Ticket de {formatarValor(perfil.ticketMin)} a {formatarValor(perfil.ticketMax)}</>
      : <>Ticket a definir</>;
  return perfil.especialidades?.length ? <>{perfil.especialidades.slice(0, 2).join(' · ')}</> : <>Especialidades a definir</>;
}

/** somenteLeitura: sem botões (usado na prévia de Meu perfil). */
export default function PerfilCard({ perfil, onVer, somenteLeitura = false }) {
  return (
    <article className="border border-slate-200 rounded-2xl p-5 flex flex-col justify-between bg-white hover:shadow-md transition-shadow">
      <div>
        <div className="flex items-start gap-3 mb-3">
          <AvatarIniciais nome={perfil.nome} tipo={perfil.tipo} foto={perfil.foto} />
          <div className="min-w-0">
            <h3 className="font-bold text-sm text-primary-600 truncate">{perfil.nome}</h3>
            <p className="text-xs text-slate-500 truncate">{perfil.subtitulo}</p>
          </div>
          <span className="ml-auto text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 shrink-0">
            {TIPOS[perfil.tipo].rotulo}
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-3">{perfil.descricao}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {perfil.setores.map((s) => (
            <span key={s} className="text-[11px] bg-primary-50 text-primary-600 px-2 py-0.5 rounded-md font-medium">{s}</span>
          ))}
          {perfil.estagios.map((e) => (
            <span key={e} className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">{e}</span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3 mb-4 gap-2">
          <span className="flex items-center gap-1 shrink-0">
            <MapPin size={13} aria-hidden="true" />
            {perfil.cidade}, {perfil.estado}
          </span>
          <span className="font-semibold text-primary-600 truncate"><InfoPorTipo perfil={perfil} /></span>
        </div>
      </div>

      {!somenteLeitura && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onVer(perfil.id)}
            aria-label={`Ver perfil de ${perfil.nome}`}
            className="flex items-center justify-center gap-1 py-2 border border-slate-200 hover:border-primary-600 hover:text-primary-600 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
          >
            Ver perfil
            <ChevronRight size={14} aria-hidden="true" />
          </button>
          <BotaoConexao perfil={perfil} />
        </div>
      )}
    </article>
  );
}