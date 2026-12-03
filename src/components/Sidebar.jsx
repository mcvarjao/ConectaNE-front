import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  Compass,
  Sparkles,
  UserPlus,
  MessageSquare,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo"; // Mantendo o componente de logo que você já tem na pasta components

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Estilo padrão para os links de navegação
  const linkClass = ({ isActive }) =>
    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? "bg-slate-100 text-[#0F294A] font-semibold"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  return (
    <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-5 flex flex-col justify-between shrink-0">
      <div>
        {/* Logotipo ConectaNE */}
        <div className="mb-8 px-2">
          <Logo />
        </div>

        {/* Menu Principal Limpo (sem "Meu perfil" duplicado) */}
        <nav className="space-y-1.5">
          <NavLink to="/dashboard" className={linkClass}>
            <div className="flex items-center gap-3">
              <LayoutGrid size={18} />
              <span>Painel</span>
            </div>
          </NavLink>

          <NavLink to="/descobrir" className={linkClass}>
            <div className="flex items-center gap-3">
              <Compass size={18} />
              <span>Descobrir</span>
            </div>
          </NavLink>

          <NavLink to="/compatibilidades" className={linkClass}>
            <div className="flex items-center gap-3">
              <Sparkles size={18} />
              <span>Compatibilidades</span>
            </div>
            <span className="bg-[#FCE8D8] text-[#C85A17] text-xs px-2 py-0.5 rounded-full font-bold">
              6
            </span>
          </NavLink>

          <NavLink to="/conexoes" className={linkClass}>
            <div className="flex items-center gap-3">
              <UserPlus size={18} />
              <span>Conexões</span>
            </div>
            <span className="bg-[#FCE8D8] text-[#C85A17] text-xs px-2 py-0.5 rounded-full font-bold">
              2
            </span>
          </NavLink>

          <NavLink to="/mensagens" className={linkClass}>
            <div className="flex items-center gap-3">
              <MessageSquare size={18} />
              <span>Mensagens</span>
            </div>
          </NavLink>
        </nav>
      </div>

      {/* Rodapé limpo apenas com o botão de Sair (sem o card de porcentagem duplicado) */}
      <div className="pt-6 border-t border-slate-100 mt-8">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut size={16} />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
}
