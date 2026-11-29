import { useEffect, useRef } from 'react';
import { X, MapPin } from 'lucide-react';
import { TIPOS } from '../constants/perfis';
import { formatarValor } from '../utils/formatadores';
import AvatarIniciais from './AvatarIniciais';
import BotaoConexao from './BotaoConexao';

function Linha({ rotulo, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-slate-500">{rotulo}</dt>
      <dd className="mt-1 flex flex-wrap gap-1.5 text-sm text-slate-700">{children}</dd>
    </div>
  );
}

const Chip = ({ children }) => (
  <span className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-md font-medium">{children}</span>
);

/** Detalhe do perfil (RF03) em <dialog> nativo: foco preso e Esc fecham sem biblioteca. */
export default function PerfilDetalhe({ perfil, onFechar }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onFechar}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="perfil-titulo"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl p-0 shadow-xl backdrop:bg-primary-700/50"
    >
      <div className="p-6">
        <div className="flex items-start gap-4">
          <AvatarIniciais nome={perfil.nome} tipo={perfil.tipo} foto={perfil.foto} tamanho="w-14 h-14 text-lg" />
          <div className="min-w-0">
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
              {TIPOS[perfil.tipo].rotulo}
            </span>
            <h2 id="perfil-titulo" className="mt-1 text-xl font-extrabold text-primary-600">{perfil.nome}</h2>
            <p className="text-sm text-slate-600">{perfil.subtitulo}</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current.close()}
            aria-label="Fechar"
            className="ml-auto p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm text-slate-700 leading-relaxed">{perfil.descricao}</p>

        <dl className="mt-5 space-y-4">
          <Linha rotulo="Localização">
            <span className="flex items-center gap-1"><MapPin size={14} aria-hidden="true" />{perfil.cidade}, {perfil.estado}</span>
          </Linha>
          <Linha rotulo="Setores">{perfil.setores.map((s) => <Chip key={s}>{s}</Chip>)}</Linha>
          <Linha rotulo={perfil.tipo === 'STARTUP' ? 'Estágio' : 'Estágios de interesse'}>
            {perfil.estagios.map((e) => <Chip key={e}>{e}</Chip>)}
          </Linha>
          {perfil.tipo === 'STARTUP' && <Linha rotulo="Valor buscado">{formatarValor(perfil.valorBuscado)}</Linha>}
          {perfil.tipo === 'INVESTIDOR' && (
            <Linha rotulo="Ticket de investimento">
              {formatarValor(perfil.ticketMin)} a {formatarValor(perfil.ticketMax)}
            </Linha>
          )}
          {perfil.tipo === 'MENTOR' && (
            <Linha rotulo="Especialidades">{perfil.especialidades.map((e) => <Chip key={e}>{e}</Chip>)}</Linha>
          )}
        </dl>

        <div className="mt-6 flex justify-end">
          <BotaoConexao perfil={perfil} className="px-5" />
        </div>
      </div>
    </dialog>
  );
}