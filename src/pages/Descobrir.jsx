import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchX, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ESTADOS_NORDESTE } from "../constants/data";
import { TIPOS, SETORES, ESTAGIOS } from "../constants/perfis";
import { normalizar } from "../utils/formatadores";
import PerfilCard from "../components/PerfilCard";
import PerfilDetalhe from "../components/PerfilDetalhe";

// Quem o usuário normalmente procura, conforme o tipo da conta
const TIPO_PADRAO = {
  STARTUP: "INVESTIDOR",
  INVESTIDOR: "STARTUP",
  MENTOR: "STARTUP",
};

const ABAS = [
  { valor: "TODOS", rotulo: "Todos" },
  ...Object.entries(TIPOS).map(([valor, { plural }]) => ({
    valor,
    rotulo: plural,
  })),
];

function Filtro({ rotulo, valor, onChange, opcoes }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
      {rotulo}
      <select
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        className="py-2 px-3 bg-white border border-slate-300 rounded-xl text-sm text-slate-700 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
      >
        <option value="">Todos</option>
        {opcoes.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Descobrir() {
  const { currentUser, users } = useAuth();

  const perfis = useMemo(
    () =>
      users
        .filter((u) => u.id !== currentUser?.id)
        .map((u) => ({
          ...u,
          tipo: u.role,
          nome: u.nomeEntidade || u.nome,
          setores: u.setores || [],
          estagios: u.estagios || [],
          especialidades: u.especialidades || [],
        })),
    [users, currentUser?.id],
  );
  const [params, setParams] = useSearchParams();
  const perfilAbertoId = params.get("perfil");
  const setPerfilAbertoId = (id) => {
    const novos = new URLSearchParams(params);
    if (id) novos.set("perfil", String(id));
    else novos.delete("perfil");
    setParams(novos, { replace: true });
  };

  // Filtros ficam na URL: o link da busca pode ser compartilhado e o botão voltar funciona
  const q = params.get("q") ?? "";
  const tipo = params.get("tipo") ?? TIPO_PADRAO[currentUser?.role] ?? "TODOS";
  const setor = params.get("setor") ?? "";
  const estagio = params.get("estagio") ?? "";
  const estado = params.get("estado") ?? "";

  const atualizar = (chave, valor) => {
    const novos = new URLSearchParams(params);
    if (valor) novos.set(chave, valor);
    else novos.delete(chave);
    setParams(novos, { replace: true });
  };

  const limparFiltros = () => {
    const novos = new URLSearchParams();
    novos.set("tipo", "TODOS");
    setParams(novos, { replace: true });
  };

  const resultados = useMemo(() => {
    const termo = normalizar(q.trim());
    return perfis.filter((p) => {
      if (tipo !== "TODOS" && p.tipo !== tipo) return false;
      if (setor && !p.setores.includes(setor)) return false;
      if (estagio && !p.estagios.includes(estagio)) return false;
      if (estado && p.estado !== estado) return false;
      if (!termo) return true;
      const texto = normalizar(
        [
          p.nome,
          p.subtitulo,
          p.descricao,
          p.cidade,
          ...p.setores,
          ...(p.especialidades ?? []),
        ].join(" "),
      );
      return texto.includes(termo);
    });
  }, [q, tipo, setor, estagio, estado, perfis]);

  const perfilAberto = perfis.find((p) => String(p.id) === perfilAbertoId);
  const temFiltro = Boolean(q || setor || estagio || estado || tipo !== "TODOS");

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary-600 tracking-tight">
          Descobrir
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Encontre startups, investidores e mentores do Nordeste e demonstre
          interesse em se conectar.
        </p>
      </section>

      <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div
          className="flex gap-2 mb-5 overflow-x-auto pb-1"
          role="group"
          aria-label="Tipo de perfil"
        >
          {ABAS.map(({ valor, rotulo }) => (
            <button
              key={valor}
              onClick={() => atualizar("tipo", valor)}
              aria-pressed={tipo === valor}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                tipo === valor
                  ? "bg-primary-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {rotulo}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <Filtro
            rotulo="Setor"
            valor={setor}
            onChange={(v) => atualizar("setor", v)}
            opcoes={SETORES.map((s) => ({ valor: s, rotulo: s }))}
          />
          <Filtro
            rotulo="Estágio"
            valor={estagio}
            onChange={(v) => atualizar("estagio", v)}
            opcoes={ESTAGIOS.map((e) => ({ valor: e, rotulo: e }))}
          />
          <Filtro
            rotulo="Estado"
            valor={estado}
            onChange={(v) => atualizar("estado", v)}
            opcoes={ESTADOS_NORDESTE.map((uf) => ({
              valor: uf.sigla,
              rotulo: uf.nome,
            }))}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 min-h-8">
          <div className="flex items-center gap-2">
            {q && (
              <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs font-semibold pl-3 pr-1.5 py-1 rounded-full">
                Busca: “{q}”
                <button
                  onClick={() => atualizar("q", "")}
                  aria-label="Remover busca"
                  className="p-0.5 rounded-full hover:bg-primary-100"
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </span>
            )}
            {temFiltro && (
              <button
                onClick={limparFiltros}
                className="text-xs font-semibold text-accent-600 hover:text-accent-700"
              >
                Limpar filtros
              </button>
            )}
          </div>
          <span
            className="text-xs text-slate-500 font-medium"
            aria-live="polite"
          >
            {resultados.length}{" "}
            {resultados.length === 1 ? "resultado" : "resultados"}
          </span>
        </div>

        {resultados.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {resultados.map((p) => (
              <PerfilCard key={p.id} perfil={p} onVer={setPerfilAbertoId} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <SearchX
              size={28}
              className="mx-auto text-slate-400 mb-3"
              aria-hidden="true"
            />
            <h2 className="text-base font-bold text-primary-600">
              Nenhum perfil encontrado
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Tente remover algum filtro ou buscar por outro termo.
            </p>
            {(temFiltro || tipo !== "TODOS") && (
              <button
                onClick={() => setParams({ tipo: "TODOS" }, { replace: true })}
                className="mt-4 px-4 py-2 bg-primary-50 text-primary-600 hover:bg-primary-100 rounded-xl text-xs font-semibold transition-colors"
              >
                Ver todos os perfis
              </button>
            )}
          </div>
        )}
      </section>

      {perfilAberto && (
        <PerfilDetalhe
          key={perfilAberto.id}
          perfil={perfilAberto}
          onFechar={() => setPerfilAbertoId(null)}
        />
      )}
    </>
  );
}

