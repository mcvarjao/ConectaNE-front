import { converterPerfis } from '../utils/perfisReais';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, X, MessageSquare, Inbox } from 'lucide-react';
import { useConexoes } from '../context/ConexoesContext';

import ConexaoItem from '../components/ConexaoItem';
import PerfilDetalhe from '../components/PerfilDetalhe';



const botaoSecundario =
  'flex items-center justify-center gap-1.5 py-2 px-3 border border-slate-200 hover:border-primary-600 hover:text-primary-600 rounded-xl text-xs font-semibold text-slate-700 transition-colors';

function Vazio({ titulo, texto, acao }) {
  return (
    <div className="text-center py-12">
      <Inbox size={28} className="mx-auto text-slate-400 mb-3" aria-hidden="true" />
      <h2 className="text-base font-bold text-primary-600">{titulo}</h2>
      <p className="text-sm text-slate-600 mt-1">{texto}</p>
      {acao}
    </div>
  );
}

const linkDescobrir = (
  <Link to="/descobrir" className="inline-block mt-4 px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white rounded-xl text-xs font-semibold transition-colors">
    Descobrir perfis
  </Link>
);

export default function Conexoes() {
  const { users: usuariosReais } = useAuth();
  const perfis = converterPerfis(usuariosReais);
  const buscarPerfil = (id) => perfis.find(p => p.id === String(id));
  const { enviadas, recebidas, conectados, pendentesRecebidas, cancelar, responder } = useConexoes();
  const [params, setParams] = useSearchParams();
  const [perfilAbertoId, setPerfilAbertoId] = useState(null);
  const aba = params.get('aba') ?? 'recebidas';

  // Recebidas: pendentes primeiro; aceitas ficam em "Conectados"
  const listaRecebidas = Object.entries(recebidas)
    .filter(([, c]) => c.status !== 'ACEITA')
    .sort(([, a], [, b]) => (a.status === 'PENDENTE' ? -1 : 1) - (b.status === 'PENDENTE' ? -1 : 1) || new Date(b.em) - new Date(a.em));
  const listaEnviadas = Object.entries(enviadas)
    .filter(([, c]) => c.status !== 'ACEITA')
    .sort(([, a], [, b]) => new Date(b.em) - new Date(a.em));
  const listaConectados = [...conectados].sort((a, b) => new Date(b.em) - new Date(a.em));

  const abas = [
    { valor: 'recebidas', rotulo: 'Recebidas', badge: pendentesRecebidas },
    { valor: 'enviadas', rotulo: 'Enviadas', badge: listaEnviadas.filter(([, c]) => c.status === 'PENDENTE').length },
    { valor: 'conectados', rotulo: 'Conectados', badge: listaConectados.length },
  ];

  const verPerfil = (id) => (
    <button type="button" onClick={() => setPerfilAbertoId(id)} className={botaoSecundario}>Ver perfil</button>
  );

  const perfilAberto = buscarPerfil(perfilAbertoId);

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary-600 tracking-tight">Conexões</h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Responda a quem demonstrou interesse em você e acompanhe os interesses que você enviou.
        </p>
      </section>

      <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1" role="tablist" aria-label="Tipos de conexão">
          {abas.map(({ valor, rotulo, badge }) => (
            <button
              key={valor}
              role="tab"
              aria-selected={aba === valor}
              onClick={() => setParams({ aba: valor }, { replace: true })}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                aba === valor ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {rotulo}
              {badge > 0 && (
                <span className={`px-1.5 rounded-full text-[11px] font-bold ${aba === valor ? 'bg-white/20' : 'bg-accent-100 text-accent-700'}`}>
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div role="tabpanel">
          {aba === 'recebidas' && (
            listaRecebidas.length ? (
              <ul className="space-y-3">
                {listaRecebidas.map(([id, c]) => {
                  const perfil = buscarPerfil(id);
                  if (!perfil) return null;
                  const pendente = c.status === 'PENDENTE';
                  return (
                    <ConexaoItem
                      key={id}
                      perfil={perfil}
                      mensagem={c.mensagem}
                      quando={c.em}
                      chip={pendente ? 'Aguardando sua resposta' : 'Recusada'}
                      chipStatus={pendente ? 'PENDENTE' : 'RECUSADA'}
                      acoes={
                        <>
                          {verPerfil(id)}
                          {pendente ? (
                            <>
                              <button type="button" onClick={() => responder(id, 'RECUSADA')} aria-label={`Recusar interesse de ${perfil.nome}`} className={botaoSecundario}>
                                <X size={14} aria-hidden="true" />
                                Recusar
                              </button>
                              <button type="button" onClick={() => responder(id, 'ACEITA')} aria-label={`Aceitar interesse de ${perfil.nome}`}
                                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors">
                                <Check size={14} aria-hidden="true" />
                                Aceitar
                              </button>
                            </>
                          ) : (
                            <button type="button" onClick={() => responder(id, 'PENDENTE')} className={botaoSecundario}>Reconsiderar</button>
                          )}
                        </>
                      }
                    />
                  );
                })}
              </ul>
            ) : (
              <Vazio titulo="Nenhum interesse recebido" texto="Quando alguém demonstrar interesse no seu perfil, aparecerá aqui. Completar o perfil ajuda." />
            )
          )}

          {aba === 'enviadas' && (
            listaEnviadas.length ? (
              <ul className="space-y-3">
                {listaEnviadas.map(([id, c]) => {
                  const perfil = buscarPerfil(id);
                  if (!perfil) return null;
                  const pendente = c.status === 'PENDENTE';
                  return (
                    <ConexaoItem
                      key={id}
                      perfil={perfil}
                      quando={c.em}
                      chip={pendente ? 'Aguardando resposta' : 'Não aceita'}
                      chipStatus={pendente ? 'PENDENTE' : 'RECUSADA'}
                      acoes={
                        <>
                          {verPerfil(id)}
                          {pendente && (
                            <button type="button" onClick={() => cancelar(id)} aria-label={`Cancelar interesse em ${perfil.nome}`} className={botaoSecundario}>
                              Cancelar interesse
                            </button>
                          )}
                        </>
                      }
                    />
                  );
                })}
              </ul>
            ) : (
              <Vazio titulo="Você ainda não enviou interesses" texto="Encontre startups, investidores e mentores e clique em “Tenho interesse”." acao={linkDescobrir} />
            )
          )}

          {aba === 'conectados' && (
            listaConectados.length ? (
              <ul className="space-y-3">
                {listaConectados.map(({ perfilId, em }) => {
                  const perfil = buscarPerfil(perfilId);
                  if (!perfil) return null;
                  return (
                    <ConexaoItem
                      key={perfilId}
                      perfil={perfil}
                      quando={em}
                      chip="Conectados"
                      chipStatus="ACEITA"
                      acoes={
                        <>
                          {verPerfil(perfilId)}
                          <Link to={`/mensagens?com=${perfilId}`} className="flex items-center justify-center gap-1.5 py-2 px-3 bg-accent-600 hover:bg-accent-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors">
                            <MessageSquare size={14} aria-hidden="true" />
                            Enviar mensagem
                          </Link>
                        </>
                      }
                    />
                  );
                })}
              </ul>
            ) : (
              <Vazio titulo="Nenhuma conexão ainda" texto="Quando um interesse for aceito pelos dois lados, a conexão aparece aqui." acao={linkDescobrir} />
            )
          )}
        </div>
      </section>

      {perfilAberto && <PerfilDetalhe key={perfilAberto.id} perfil={perfilAberto} onFechar={() => setPerfilAbertoId(null)} />}
    </>
  );
}
