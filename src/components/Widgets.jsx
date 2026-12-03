import { converterPerfis } from '../utils/perfisReais';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useMensagens } from '../context/MensagensContext';

import { tempoRelativo } from '../utils/formatadores';
import AvatarIniciais from './AvatarIniciais';

export function ConversationsWidget() {
  const { users } = useAuth();
  const perfis = converterPerfis(users);
  const { conversas, naoLidasDe } = useMensagens();

  const recentes = Object.entries(conversas)
    .map(([id, msgs]) => ({ perfil: perfis.find((p) => p.id === id), ultima: msgs.at(-1) }))
    .filter((c) => c.perfil && c.ultima)
    .sort((a, b) => new Date(b.ultima.em) - new Date(a.ultima.em))
    .slice(0, 3);

  return (
    <article className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-primary-600">Conversas recentes</h3>
        <Link to="/mensagens" className="text-xs text-slate-500 hover:text-accent-600 font-medium">Ver todas</Link>
      </div>
      {recentes.length === 0 ? (
        <p className="text-xs text-slate-500">Suas conversas aparecerão aqui depois que uma conexão for aceita.</p>
      ) : (
        <div className="space-y-4">
          {recentes.map(({ perfil, ultima }) => (
            <Link key={perfil.id} to={`/mensagens?com=${perfil.id}`} className="flex items-center justify-between gap-3 rounded-xl hover:bg-slate-50 -mx-2 px-2 py-1">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarIniciais nome={perfil.nome} tipo={perfil.tipo} foto={perfil.foto} tamanho="w-9 h-9 text-xs" />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 truncate">{perfil.nome}</h4>
                  <p className="text-xs text-slate-500 truncate">{ultima.de === 'eu' ? 'Você: ' : ''}{ultima.texto}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[11px] text-slate-500">{tempoRelativo(ultima.em)}</span>
                {naoLidasDe(perfil.id) > 0 && <span className="w-2 h-2 rounded-full bg-accent-600" aria-label="Não lida" />}
              </div>
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}

export function RecentActivityWidget() {
  const atividades = [
    { id: 'a1', cor: 'bg-accent-500', texto: 'Sertão Bio demonstrou interesse em conversar com você.', tempo: 'há 8 min' },
    { id: 'a2', cor: 'bg-primary-600', texto: 'A compatibilidade com Maré Capital subiu para 87%.', tempo: 'há 2 h' },
    { id: 'a3', cor: 'bg-slate-300', texto: 'Complete seu perfil para receber recomendações mais precisas.', tempo: 'ontem' },
  ];

  return (
    <article className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-primary-600">Atividade recente</h3>
        <span className="text-[11px] bg-accent-100 text-accent-700 px-2 py-0.5 rounded-full font-bold">3 novas</span>
      </div>
      <div className="space-y-4">
        {atividades.map((item) => (
          <div key={item.id} className="flex gap-3">
            <span className={`w-2 h-2 rounded-full ${item.cor} mt-1.5 shrink-0`} aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-700 leading-snug">{item.texto}</p>
              <span className="text-[10px] text-slate-500">{item.tempo}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
