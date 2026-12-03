import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';

export default function MatchCard({ oportunidade }) {
  const navigate = useNavigate();
  return (
    <article className="border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:shadow-md transition-shadow bg-white">
      <div>
        {/* Identificação e nível de compatibilidade */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <img
              src={oportunidade.avatar}
              alt={oportunidade.responsavel}
              className="w-10 h-10 rounded-full object-cover border border-slate-100"
            />
            <div>
              <h3 className="font-bold text-sm text-primary-600">{oportunidade.nome}</h3>
              <span className="text-xs text-slate-500 block">{oportunidade.responsavel}</span>
            </div>
          </div>
          <span className="bg-accent-50 text-accent-700 text-xs font-black px-2.5 py-1 rounded-lg">
            {oportunidade.match}%
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-4">{oportunidade.descricao}</p>

        {/* Setor, estágio e localização */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {[oportunidade.setor, oportunidade.estagio, oportunidade.localizacao].map((item) => (
            <span key={item} className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
              {item}
            </span>
          ))}
        </div>

        {/* Justificativa de compatibilidade (RF04) */}
        <div className="border-t border-slate-100 pt-3 mb-4">
          <span className="text-xs font-semibold text-slate-500 block mb-2">Por que combina</span>
          <ul className="space-y-1">
            {oportunidade.motivos.map((motivo) => (
              <li key={motivo} className="flex items-center gap-1.5 text-xs text-slate-600">
                <Check size={14} className="text-accent-600 shrink-0" aria-hidden="true" />
                <span>{motivo}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Abertura de perfil (RF03 / RF06) */}
      <button onClick={() => navigate(`/descobrir?tipo=TODOS&perfil=${oportunidade.id}`)} className="w-full flex items-center justify-center gap-1 py-2 border border-slate-200 hover:border-primary-600 hover:text-primary-600 rounded-xl text-xs font-semibold text-slate-700 transition-colors">
        Ver perfil
        <ChevronRight size={14} aria-hidden="true" />
      </button>
    </article>
  );
}