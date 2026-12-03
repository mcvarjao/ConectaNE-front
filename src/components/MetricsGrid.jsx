import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function MetricsGrid() {
  const { currentUser } = useAuth();
  const [resumo, setResumo] = useState(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    if (!currentUser?.id) return;

    let ativo = true;

    const carregar = async () => {
      try {
        const dados = await api.obterResumo(currentUser.id);
        if (ativo) {
          setResumo(dados);
          setErro(false);
        }
      } catch {
        if (ativo) setErro(true);
      }
    };

    carregar();
    const timer = setInterval(carregar, 5000);

    return () => {
      ativo = false;
      clearInterval(timer);
    };
  }, [currentUser?.id]);

  const metricas = [
    { rotulo: "Compatibilidades", ...resumo?.compatibilidades },
    { rotulo: "Conexões", ...resumo?.conexoes },
    { rotulo: "Mensagens", ...resumo?.mensagens },
    { rotulo: "Visualizações", ...resumo?.visualizacoes },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metricas.map(({ rotulo, valor, detalhe }) => (
        <article
          key={rotulo}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"
        >
          <span className="text-xs text-slate-500 font-medium">{rotulo}</span>

          <div className="text-2xl font-black text-primary-600 mt-1">
            {erro ? "N/D" : (valor ?? "...")}
          </div>

          <span className="text-[11px] font-semibold text-slate-500">
            {erro ? "Falha ao carregar" : detalhe}
          </span>
        </article>
      ))}
    </section>
  );
}
