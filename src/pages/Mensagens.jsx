import { converterPerfis } from '../utils/perfisReais';
import { useAuth } from '../context/AuthContext';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Send } from 'lucide-react';
import { useConexoes } from '../context/ConexoesContext';
import { useMensagens } from '../context/MensagensContext';
import { TIPOS } from '../constants/perfis';
import { formatarDataHora, tempoRelativo } from '../utils/formatadores';
import AvatarIniciais from '../components/AvatarIniciais';

const MAX = 1000;


function Conversa({ perfil, onVoltar }) {
  const { conversas, enviar } = useMensagens();
  const mensagens = conversas[perfil.id] ?? [];
  const [texto, setTexto] = useState('');
  const fimRef = useRef(null);

  // Rola até a última mensagem ao abrir e ao enviar
  useEffect(() => {
    fimRef.current?.scrollIntoView({ block: 'end' });
  }, [mensagens.length]);

  const submeter = (e) => {
    e.preventDefault();
    const limpo = texto.trim();
    if (!limpo) return;
    enviar(perfil.id, limpo); // com o backend: await api.post(`/conversas/${perfil.id}/mensagens`, { texto })
    setTexto('');
  };

  // Enter envia; Shift+Enter quebra a linha
  const aoTeclar = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) submeter(e);
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <header className="flex items-center gap-3 p-4 border-b border-slate-200">
        <button type="button" onClick={onVoltar} aria-label="Voltar para as conversas" className="md:hidden p-1.5 -ml-1.5 rounded-lg text-slate-600 hover:bg-slate-100">
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <AvatarIniciais nome={perfil.nome} tipo={perfil.tipo} foto={perfil.foto} />
        <div className="min-w-0">
          <h2 className="font-bold text-sm text-primary-600 truncate">{perfil.nome}</h2>
          <p className="text-xs text-slate-500 truncate">{TIPOS[perfil.tipo].rotulo} · {perfil.subtitulo}</p>
        </div>
      </header>

      <div role="log" aria-live="polite" aria-label={`Conversa com ${perfil.nome}`} className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream/60">
        {mensagens.length === 0 && (
          <p className="text-center text-sm text-slate-500 py-8">
            Vocês estão conectados. Envie a primeira mensagem para {perfil.nome}.
          </p>
        )}
        {mensagens.map((m) => {
          const minha = m.de === 'eu';
          return (
            <div key={m.id} className={`flex ${minha ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm whitespace-pre-wrap break-words ${
                minha ? 'bg-primary-600 text-white rounded-br-md' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-md'
              }`}>
                {m.texto}
                <span className={`block text-[11px] mt-1 ${minha ? 'text-primary-100' : 'text-slate-500'}`}>
                  {formatarDataHora(m.em)}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={fimRef} />
      </div>

      <form onSubmit={submeter} className="flex items-end gap-2 p-3 border-t border-slate-200">
        <label htmlFor="nova-mensagem" className="sr-only">Mensagem para {perfil.nome}</label>
        <textarea
          id="nova-mensagem"
          rows={1}
          maxLength={MAX}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={aoTeclar}
          placeholder="Escreva uma mensagem"
          className="flex-1 resize-none max-h-32 py-2 px-3 border border-slate-300 rounded-xl text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
        />
        <button
          type="submit"
          disabled={!texto.trim()}
          aria-label="Enviar mensagem"
          className="p-2.5 bg-accent-600 hover:bg-accent-700 disabled:bg-slate-300 text-white rounded-xl transition-colors"
        >
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

export default function Mensagens() {
  const { users: usuariosReais } = useAuth();
  const perfis = converterPerfis(usuariosReais);
  const buscarPerfil = (id) => perfis.find(p => p.id === String(id));
  const { conectados } = useConexoes();
  const { conversas, naoLidasDe, marcarComoLida } = useMensagens();
  const [params, setParams] = useSearchParams();

  // Só conversa com quem está conectado
  const lista = conectados
    .map(({ perfilId, em }) => {
      const perfil = buscarPerfil(perfilId);
      const ultima = (conversas[perfilId] ?? []).at(-1);
      return perfil && { perfil, ultima, naoLidas: naoLidasDe(perfilId), ordem: ultima?.em ?? em };
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.ordem) - new Date(a.ordem));

  const com = params.get('com');
  const ativa = lista.find((c) => c.perfil.id === com)?.perfil ?? null;
  const naoLidasAtiva = ativa ? naoLidasDe(ativa.id) : 0;

  // Abrir a conversa marca as mensagens como lidas
  useEffect(() => {
    if (ativa && naoLidasAtiva > 0) marcarComoLida(ativa.id);
  }, [ativa, naoLidasAtiva, marcarComoLida]);

  const abrir = (id) => setParams({ com: id }, { replace: true });
  const voltar = () => setParams({}, { replace: true });

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary-600 tracking-tight">Mensagens</h1>
        <p className="text-sm text-slate-600 mt-0.5">Converse com quem aceitou se conectar com você.</p>
      </section>

      {lista.length === 0 ? (
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center py-12">
          <MessageSquare size={28} className="mx-auto text-slate-400 mb-3" aria-hidden="true" />
          <h2 className="text-base font-bold text-primary-600">Você ainda não tem conversas</h2>
          <p className="text-sm text-slate-600 mt-1">As mensagens ficam disponíveis depois que um interesse é aceito pelos dois lados.</p>
          <Link to="/descobrir" className="inline-block mt-4 px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white rounded-xl text-xs font-semibold transition-colors">
            Descobrir perfis
          </Link>
        </section>
      ) : (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex h-[70vh] min-h-[28rem]">
          <nav aria-label="Conversas" className={`${ativa ? 'hidden md:block' : 'block'} w-full md:w-80 md:border-r border-slate-200 overflow-y-auto shrink-0`}>
            <ul>
              {lista.map(({ perfil, ultima, naoLidas }) => {
                const selecionada = ativa?.id === perfil.id;
                return (
                  <li key={perfil.id}>
                    <button
                      type="button"
                      onClick={() => abrir(perfil.id)}
                      aria-current={selecionada ? 'true' : undefined}
                      className={`w-full flex items-center gap-3 p-4 text-left border-b border-slate-100 transition-colors ${
                        selecionada ? 'bg-primary-50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <AvatarIniciais nome={perfil.nome} tipo={perfil.tipo} foto={perfil.foto} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className={`text-sm truncate ${naoLidas ? 'font-extrabold text-primary-600' : 'font-bold text-slate-800'}`}>{perfil.nome}</h3>
                          {ultima && <span className="text-[11px] text-slate-500 shrink-0">{tempoRelativo(ultima.em)}</span>}
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-xs truncate ${naoLidas ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>
                            {ultima ? `${ultima.de === 'eu' ? 'Você: ' : ''}${ultima.texto}` : 'Comece a conversa'}
                          </p>
                          {naoLidas > 0 && (
                            <span className="bg-accent-600 text-white text-[11px] font-bold px-1.5 min-w-5 text-center rounded-full shrink-0" aria-label={`${naoLidas} não lidas`}>
                              {naoLidas}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={`${ativa ? 'flex' : 'hidden md:flex'} flex-1 min-w-0`}>
            {ativa ? (
              <div className="flex-1 min-w-0"><Conversa key={ativa.id} perfil={ativa} onVoltar={voltar} /></div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <MessageSquare size={28} className="mb-3 text-slate-400" aria-hidden="true" />
                <p className="text-sm">Selecione uma conversa para começar.</p>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
