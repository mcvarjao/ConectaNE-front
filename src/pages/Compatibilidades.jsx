import { useNavigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Sparkles, Check, MapPin, Handshake, ChevronRight } from "lucide-react";
import { gerarCompatibilidades } from "../utils/compatibilidades";
import { useConexoes } from "../context/ConexoesContext";

export default function Compatibilidades() {
  const navigate = useNavigate();
  const { currentUser, users } = useAuth();
  const oportunidadesReais = gerarCompatibilidades(currentUser, users);
  const [filtroScore, setFiltroScore] = useState("TODOS"); // 'TODOS' | 'ALTA' (>85%)
  const { solicitar, statusCom } = useConexoes();

  const listaFiltrada = oportunidadesReais.filter((item) => {
    if (filtroScore === "ALTA") return item.match >= 85;
    return true;
  });

  const handleInteresse = async (id) => {
    await solicitar(id);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col md:flex-row font-sans text-slate-800">
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {/* Cabeçalho da Página */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#0F294A] tracking-tight">
                Compatibilidades
              </h1>
              <span className="bg-[#FCE8D8] text-[#C85A17] text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Sparkles size={13} /> Matchmaking RF04
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Conexões calculadas automaticamente com base no seu perfil, setor,
              estágio e localização no Nordeste.
            </p>
          </div>

          {/* Filtro de Afinidade */}
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 self-start">
            <button
              onClick={() => setFiltroScore("TODOS")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filtroScore === "TODOS"
                  ? "bg-[#0F294A] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              Todas ({oportunidadesReais.length})
            </button>
            <button
              onClick={() => setFiltroScore("ALTA")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filtroScore === "ALTA"
                  ? "bg-[#0F294A] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              Alta afinidade (+85%)
            </button>
          </div>
        </div>

        {/* Lista de Cards de Compatibilidade */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {listaFiltrada.length === 0 && (
      <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
        Nenhuma compatibilidade encontrada para este filtro.
      </div>
    )}
    {listaFiltrada.map((item) => {
            const jaDemonstrou = Boolean(statusCom(item.id));

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={item.avatar}
                        alt={item.responsavel}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                      />
                      <div>
                        <h3 className="font-bold text-base text-[#0F294A]">
                          {item.nome}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {item.responsavel}
                        </p>
                      </div>
                    </div>

                    {/* Selo de Percentual de Match */}
                    <div className="text-right">
                      <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-black px-3 py-1 rounded-xl">
                        {item.match}% match
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.descricao}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                      {item.setor}
                    </span>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                      {item.estagio}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1 ml-auto">
                      <MapPin size={14} /> {item.localizacao}
                    </span>
                  </div>

                  {/* Explicação do Algoritmo (Por que combina) */}
                  <div className="bg-slate-50 rounded-xl p-3.5 mb-5 border border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Critérios compatíveis
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {item.motivos.map((motivo, idx) => (
                        <span
                          key={idx}
                          className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                        >
                          <Check size={14} className="text-emerald-600" />
                          {motivo}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button onClick={() => navigate(`/descobrir?tipo=TODOS&perfil=${item.id}`)} className="flex items-center justify-center gap-1.5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors">
                    Ver perfil
                    <ChevronRight size={15} />
                  </button>

                  <button
                    onClick={() => handleInteresse(item.id)}
                    disabled={jaDemonstrou}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      jaDemonstrou
                        ? "bg-emerald-600 text-white cursor-default"
                        : "bg-[#C85A17] hover:bg-[#b04d12] text-white shadow-sm"
                    }`}
                  >
                    <Handshake size={15} />
                    {jaDemonstrou ? "Interesse enviado" : "Tenho interesse"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
