import { useState } from 'react';
import { Lock, ShieldCheck, Bell, CheckCircle2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';

export default function Configuracoes() {
  const { currentUser } = useAuth();
  const [salvo, setSalvo] = useState(false);

  const [preferencias, setPreferencias] = useState({
    perfilVisivel: true,
    ocultarContatoAntesMatch: true, // Conformidade LGPD (RNF03)
    alertaEmailMatch: true,
    alertaEmailMensagem: false,
  });

  const handleSalvar = (e) => {
    e.preventDefault();
    setSalvo(true);
    setTimeout(() => setSalvo(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col md:flex-row font-sans text-slate-800">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Header />

        <div className="max-w-3xl">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#0F294A] tracking-tight">
              Configurações
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Gerencie a segurança da sua conta, privacidade (LGPD) e notificações.
            </p>
          </div>

          {salvo && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2.5 text-sm text-emerald-800 font-medium">
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
              Preferências atualizadas com sucesso!
            </div>
          )}

          <form onSubmit={handleSalvar} className="space-y-6">
            {/* Bloco 1: Segurança e Acesso (RNF01) */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-4">
                <Lock size={18} className="text-[#0F294A]" />
                <h2 className="text-base font-bold text-[#0F294A]">Conta e Segurança</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    E-mail de acesso
                  </label>
                  <input
                    type="email"
                    disabled
                    value={currentUser?.email || ''}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nova senha (opcional)
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm outline-none focus:border-[#0F294A]"
                  />
                </div>
              </div>
            </section>

            {/* Bloco 2: Privacidade e LGPD (RNF03) */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-4">
                <ShieldCheck size={18} className="text-emerald-600" />
                <h2 className="text-base font-bold text-[#0F294A]">Privacidade e Proteção de Dados (LGPD)</h2>
              </div>

              <div className="space-y-4">
                <label className="flex items-start justify-between gap-4 cursor-pointer">
                  <div>
                    <span className="text-sm font-semibold text-slate-800 block">
                      Exibir perfil na aba Descobrir
                    </span>
                    <span className="text-xs text-slate-500">
                      Permite que outros participantes do ecossistema encontrem você nas buscas.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferencias.perfilVisivel}
                    onChange={(e) =>
                      setPreferencias({ ...preferencias, perfilVisivel: e.target.checked })
                    }
                    className="mt-1 h-4 w-4 accent-[#0F294A]"
                  />
                </label>

                <label className="flex items-start justify-between gap-4 cursor-pointer pt-3 border-t border-slate-100">
                  <div>
                    <span className="text-sm font-semibold text-slate-800 block">
                      Ocultar dados de contato direto antes da conexão mútua
                    </span>
                    <span className="text-xs text-slate-500">
                      Seu e-mail e telefone só serão liberados após ambas as partes aceitarem a conexão.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferencias.ocultarContatoAntesMatch}
                    onChange={(e) =>
                      setPreferencias({
                        ...preferencias,
                        ocultarContatoAntesMatch: e.target.checked,
                      })
                    }
                    className="mt-1 h-4 w-4 accent-[#0F294A]"
                  />
                </label>
              </div>
            </section>

            {/* Bloco 3: Preferências de Notificações */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-4">
                <Bell size={18} className="text-[#C85A17]" />
                <h2 className="text-base font-bold text-[#0F294A]">Alertas por E-mail</h2>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-slate-700">
                    Notificar quando surgir uma nova compatibilidade acima de 80%
                  </span>
                  <input
                    type="checkbox"
                    checked={preferencias.alertaEmailMatch}
                    onChange={(e) =>
                      setPreferencias({ ...preferencias, alertaEmailMatch: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#0F294A]"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-slate-700">
                    Notificar ao receber novas mensagens no chat
                  </span>
                  <input
                    type="checkbox"
                    checked={preferencias.alertaEmailMensagem}
                    onChange={(e) =>
                      setPreferencias({ ...preferencias, alertaEmailMensagem: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#0F294A]"
                  />
                </label>
              </div>
            </section>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#C85A17] hover:bg-[#b04d12] text-white rounded-xl text-sm font-semibold shadow-sm transition-colors"
              >
                Salvar configurações
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}