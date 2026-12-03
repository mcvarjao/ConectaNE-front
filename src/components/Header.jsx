import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [busca, setBusca] = useState("");

  const pesquisar = (e) => {
    e.preventDefault();
    navigate(`/descobrir?tipo=TODOS&q=${encodeURIComponent(busca.trim())}`);
  };

  // Gera as iniciais do usuário (ex: Roberto Mendes -> RM)
  const obterIniciais = (nome) => {
    if (!nome) return 'RM';
    return nome
      .split(' ')
      .map((parte) => parte[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
      {/* Barra de Pesquisa Global */}
      <form onSubmit={pesquisar} className="relative w-full sm:w-96">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar startup, setor ou cidade"
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm outline-none shadow-sm focus:border-[#0F294A] transition-all"
        />
      </form>

      {/* Ícones Interativos do Topo: Notificações, Configurações e Meu Perfil */}
      <div className="flex items-center gap-3 self-end sm:self-auto">
        {/* Botão de Notificações */}
        <button
          onClick={() => navigate('/notificacoes')}
          title="Notificações"
          className="p-2.5 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 hover:text-[#0F294A] relative transition-colors shadow-sm"
        >
          <Bell size={18} />
          <span className="w-2 h-2 bg-[#C85A17] rounded-full absolute top-2 right-2.5 ring-2 ring-white" />
        </button>

        {/* Botão de Configurações */}
        <button
          onClick={() => navigate('/configuracoes')}
          title="Configurações"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#0F294A] transition-colors shadow-sm"
        >
          <Settings size={16} />
          <span>Configurações</span>
        </button>

        {/* Quadradinho do Perfil -> Abre a página Meu Perfil */}
        <button
          onClick={() => navigate('/meu-perfil')}
          title="Acessar Meu Perfil"
          className="w-10 h-10 rounded-xl bg-[#FBE5C8] hover:bg-[#f7d7ad] text-[#0F294A] font-bold text-xs flex items-center justify-center shadow-sm border border-[#f3cfa0] transition-transform active:scale-95 cursor-pointer"
        >
          {obterIniciais(currentUser?.nome)}
        </button>
      </div>
    </header>
  );
}