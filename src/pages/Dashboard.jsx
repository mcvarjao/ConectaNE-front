import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { gerarCompatibilidades } from '../utils/compatibilidades';
import { roleConfig } from '../constants/roles';
import { saudacao } from '../utils/iniciais';
import MetricsGrid from '../components/MetricsGrid';
import MatchCard from '../components/MatchCard';
import { ConversationsWidget, RecentActivityWidget } from '../components/Widgets';

export default function Dashboard() {
  const { currentUser, users } = useAuth();
  const oportunidadesReais = gerarCompatibilidades(currentUser, users);
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');
  const config = roleConfig(currentUser?.role);

  // Categorias geradas a partir dos dados, em vez de lista fixa (RF05)
  const categorias = useMemo(
    () => ['Todos', ...new Set(oportunidadesReais.map((o) => o.categoriaFiltro))],
    [oportunidadesReais]
  );
  const oportunidades =
    filtroAtivo === 'Todos'
      ? oportunidadesReais
      : oportunidadesReais.filter((o) => o.categoriaFiltro === filtroAtivo);

  const primeiroNome = currentUser?.nome?.split(' ')[0] ?? '';

  return (
    <>
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <p className="text-sm font-semibold text-accent-600">
            {saudacao()}{primeiroNome && `, ${primeiroNome}`}
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-primary-600 tracking-tight">
            Seu painel de conexões
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">{config.subtituloPainel}</p>
        </div>
        <Link
          to="/descobrir"
          className="flex items-center gap-2 px-4 py-2.5 bg-accent-600 hover:bg-accent-700 text-white rounded-xl text-xs font-semibold shadow-md transition-colors"
        >
          <Sparkles size={16} aria-hidden="true" />
          {config.cta}
        </Link>
      </section>

      <MetricsGrid />

      {/* Compatibilidades (RF04 / RF05) */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-base font-bold text-primary-600">{config.tituloMatches}</h2>
            <p className="text-xs text-slate-500">Baseadas em setor, estágio, ticket e localização.</p>
          </div>
          <span className="text-xs text-slate-500 font-medium" aria-live="polite">
            {oportunidades.length} {oportunidades.length === 1 ? 'resultado' : 'resultados'}
          </span>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-1" role="group" aria-label="Filtrar por setor">
          {categorias.map((aba) => (
            <button
              key={aba}
              onClick={() => setFiltroAtivo(aba)}
              aria-pressed={filtroAtivo === aba}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                filtroAtivo === aba
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {aba}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {oportunidades.map((item) => (
            <MatchCard key={item.id} oportunidade={item} />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConversationsWidget />
        <RecentActivityWidget />
      </section>
    </>
  );
}
