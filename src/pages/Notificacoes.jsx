import { useState } from 'react';
import { Bell, Handshake, Sparkles, MessageSquare, CheckCheck } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function Notificacoes() {
  const [notificacoes, setNotificacoes] = useState([
    {
      id: 1,
      tipo: 'conexao',
      titulo: 'Nova solicitação de conexão',
      descricao: 'Sertão Bio (Ana Beatriz) demonstrou interesse em se conectar com você.',
      tempo: 'há 8 minutos',
      lida: false,
    },
    {
      id: 2,
      tipo: 'match',
      titulo: 'Nova compatibilidade encontrada (92%)',
      descricao: 'A startup VivaSertão possui alta aderência aos seus critérios de atuação.',
      tempo: 'há 2 horas',
      lida: false,
    },
    {
      id: 3,
      tipo: 'mensagem',
      titulo: 'Mensagem recebida',
      descricao: 'Rafael Moura (Maré Capital) enviou uma nova mensagem na conversa.',
      tempo: 'ontem às 16:40',
      lida: true,
    },
  ]);

  const marcarTodasComoLidas = () => {
    setNotificacoes(notificacoes.map((n) => ({ ...n, lida: true })));
  };

  const renderIcone = (tipo) => {
    switch (tipo) {
      case 'conexao':
        return <Handshake size={18} className="text-[#C85A17]" />;
      case 'match':
        return <Sparkles size={18} className="text-emerald-600" />;
      default:
        return <MessageSquare size={18} className="text-[#0F294A]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col md:flex-row font-sans text-slate-800">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Header />

        <div className="max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#0F294A] tracking-tight">
                Notificações
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Acompanhe atualizações sobre conexões, mensagens e novas compatibilidades.
              </p>
            </div>

            <button
              onClick={marcarTodasComoLidas}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 self-start transition-colors"
            >
              <CheckCheck size={16} className="text-[#0F294A]" />
              Marcar todas como lidas
            </button>
          </div>

          {/* Lista de Notificações */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm divide-y divide-slate-100 overflow-hidden">
            {notificacoes.map((item) => (
              <div
                key={item.id}
                className={`p-5 flex items-start gap-4 transition-colors ${
                  !item.lida ? 'bg-[#FFFBF7]' : 'bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                  {renderIcone(item.tipo)}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F294A]">{item.titulo}</h3>
                    <span className="text-[11px] text-slate-400 shrink-0">{item.tempo}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.descricao}</p>
                </div>

                {!item.lida && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C85A17] mt-2 shrink-0" title="Não lida" />
                )}
              </div>
            ))}

            {notificacoes.length === 0 && (
              <div className="p-10 text-center text-slate-400">
                <Bell size={28} className="mx-auto mb-2 opacity-40" />
                <p className="text-sm">Nenhuma notificação no momento.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}