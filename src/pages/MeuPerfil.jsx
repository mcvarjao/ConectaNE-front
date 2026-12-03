import { useState } from "react";
import {
  Building2,
  MapPin,
  Globe,
  DollarSign,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePerfil } from "../context/PerfilContext";
import { ESTADOS_NORDESTE } from "../constants/data";
import {
  SETORES,
  ESTAGIOS,
  DISPONIBILIDADES,
  TIPOS,
} from "../constants/perfis";
import {
  calcularPercentual,
  paraCard,
  paraFormulario,
  paraSalvar,
} from "../utils/perfil";
import CampoTexto from "../components/CampoTexto";
import CampoOpcoes from "../components/CampoOpcoes";
import CampoTags from "../components/CampoTags";
import CampoFoto from "../components/CampoFoto";
import PerfilCard from "../components/PerfilCard";

// Rótulos e textos de ajuda que mudam conforme o tipo de conta (RF02)
const TEXTOS = {
  STARTUP: {
    foto: "Logo da empresa",
    entidade: "Nome da startup",
    descricao: "Descrição do negócio",
    descricaoAjuda:
      "Qual problema vocês resolvem e qual é a tração atual? Investidores leem isto primeiro.",
    setores: "Setor de atuação",
    estagios: "Estágio atual",
    estagiosAjuda: "Escolha o que melhor descreve a startup hoje.",
  },
  INVESTIDOR: {
    foto: "Foto ou logo do fundo",
    entidade: "Nome do fundo ou da tese",
    descricao: "Tese de investimento",
    descricaoAjuda:
      "Que tipo de negócio você apoia e o que espera dos fundadores?",
    setores: "Setores de interesse",
    estagios: "Estágios em que investe",
    estagiosAjuda: "Pode marcar mais de um.",
  },
  MENTOR: {
    foto: "Foto de perfil",
    entidade: "Nome ou área de mentoria",
    descricao: "Sobre você",
    descricaoAjuda: "Conte sua experiência e como pode ajudar os fundadores.",
    setores: "Setores em que atua",
    estagios: "Estágios que acompanha",
    estagiosAjuda: "Pode marcar mais de um.",
  },
};

const classeSecao =
  "bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5";

export default function MeuPerfil() {
  const { currentUser } = useAuth();
  const { perfil, salvar } = usePerfil();
  const role = currentUser?.role ?? "STARTUP";
  const textos = TEXTOS[role];

  const [draft, setDraft] = useState(() => paraFormulario(perfil));
  const [erro, setErro] = useState("");
  const [salvo, setSalvo] = useState(false);

  const mudar = (campo, valor) => {
    setDraft((d) => ({ ...d, [campo]: valor }));
    setSalvo(false);
  };
  const aoDigitar = (campo) => (e) => mudar(campo, e.target.value);

  const percentual = calcularPercentual(role, paraSalvar(draft));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    const dados = paraSalvar(draft);
    if (
      role === "INVESTIDOR" &&
      dados.ticketMin &&
      dados.ticketMax &&
      dados.ticketMax < dados.ticketMin
    ) {
      setErro("O ticket máximo precisa ser maior ou igual ao ticket mínimo.");
      return;
    }
    try {
      setSalvo(false);
      await salvar(dados);
      setSalvo(true);
    } catch (err) {
      setErro(err.message || "Erro ao salvar perfil.");
    }
  };

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary-600 tracking-tight">
          Meu perfil
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Estas informações definem como você aparece no Descobrir e com quem
          você é compatível.
        </p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        <form onSubmit={handleSubmit} className="xl:col-span-2 space-y-6">
          <section className={classeSecao} aria-labelledby="sec-sobre">
            <h2 id="sec-sobre" className="text-base font-bold text-primary-600">
              Apresentação
            </h2>

            <CampoFoto
              label={textos.foto}
              ajuda="PNG, JPG ou WebP de até 5 MB. Imagens quadradas funcionam melhor; o centro é recortado."
              valor={draft.foto}
              nome={draft.nomeEntidade || currentUser?.nome}
              tipo={role}
              onChange={(v) => mudar("foto", v)}
            />

            <CampoTexto
              label={textos.entidade}
              icon={Building2}
              type="text"
              required
              value={draft.nomeEntidade}
              onChange={aoDigitar("nomeEntidade")}
            />

            <div>
              <label
                htmlFor="descricao"
                className="block text-sm font-medium text-slate-700"
              >
                {textos.descricao}
              </label>
              <p className="text-xs text-slate-500 mt-0.5">
                {textos.descricaoAjuda}
              </p>
              <textarea
                id="descricao"
                rows={4}
                maxLength={400}
                value={draft.descricao}
                onChange={aoDigitar("descricao")}
                className="mt-1 block w-full py-2 px-3 border border-slate-300 rounded-xl text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              />
              <p className="text-right text-[11px] text-slate-500 mt-1">
                {draft.descricao.length}/400
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CampoTexto
                label="Cidade"
                icon={MapPin}
                type="text"
                autoComplete="address-level2"
                value={draft.cidade}
                onChange={aoDigitar("cidade")}
              />
              <CampoTexto label="Estado">
                {(id, classe) => (
                  <select
                    id={id}
                    className={`${classe} bg-white`}
                    value={draft.estado}
                    onChange={aoDigitar("estado")}
                  >
                    <option value="">Selecione</option>
                    {ESTADOS_NORDESTE.map((uf) => (
                      <option key={uf.sigla} value={uf.sigla}>
                        {uf.nome}
                      </option>
                    ))}
                  </select>
                )}
              </CampoTexto>
            </div>
          </section>

          <section className={classeSecao} aria-labelledby="sec-foco">
            <h2 id="sec-foco" className="text-base font-bold text-primary-600">
              Foco
            </h2>
            <CampoOpcoes
              legenda={textos.setores}
              opcoes={SETORES}
              valor={draft.setores}
              multiplo={role !== "STARTUP"}
              onChange={(v) => mudar("setores", v)}
            />
            <CampoOpcoes
              legenda={textos.estagios}
              ajuda={textos.estagiosAjuda}
              opcoes={ESTAGIOS}
              valor={draft.estagios}
              multiplo={role !== "STARTUP"}
              onChange={(v) => mudar("estagios", v)}
            />
          </section>

          <section className={classeSecao} aria-labelledby="sec-detalhes">
            <h2
              id="sec-detalhes"
              className="text-base font-bold text-primary-600"
            >
              {role === "STARTUP"
                ? "Captação"
                : role === "INVESTIDOR"
                  ? "Investimento"
                  : "Mentoria"}
            </h2>

            {role === "STARTUP" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CampoTexto
                  label="Valor buscado (R$)"
                  icon={DollarSign}
                  type="number"
                  min="0"
                  step="10000"
                  inputMode="numeric"
                  placeholder="Ex: 1500000"
                  value={draft.valorBuscado}
                  onChange={aoDigitar("valorBuscado")}
                />
                <CampoTexto
                  label="Site"
                  icon={Globe}
                  type="url"
                  placeholder="https://suastartup.com.br"
                  value={draft.site}
                  onChange={aoDigitar("site")}
                />
              </div>
            )}

            {role === "INVESTIDOR" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CampoTexto
                  label="Ticket mínimo (R$)"
                  icon={DollarSign}
                  type="number"
                  min="0"
                  step="10000"
                  inputMode="numeric"
                  placeholder="Ex: 100000"
                  value={draft.ticketMin}
                  onChange={aoDigitar("ticketMin")}
                />
                <CampoTexto
                  label="Ticket máximo (R$)"
                  icon={DollarSign}
                  type="number"
                  min="0"
                  step="10000"
                  inputMode="numeric"
                  placeholder="Ex: 500000"
                  value={draft.ticketMax}
                  onChange={aoDigitar("ticketMax")}
                />
              </div>
            )}

            {role === "MENTOR" && (
              <>
                <CampoTags
                  label="Especialidades"
                  ajuda="Digite e pressione Enter para adicionar."
                  placeholder="Ex: Captação, vendas B2B, produto"
                  valor={draft.especialidades}
                  onChange={(v) => mudar("especialidades", v)}
                />
                <CampoTexto label="Disponibilidade para mentorias">
                  {(id, classe) => (
                    <select
                      id={id}
                      className={`${classe} bg-white`}
                      value={draft.disponibilidade}
                      onChange={aoDigitar("disponibilidade")}
                    >
                      <option value="">Selecione</option>
                      {DISPONIBILIDADES.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  )}
                </CampoTexto>
              </>
            )}
          </section>

          {erro && (
            <div
              role="alert"
              className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-sm text-red-700"
            >
              <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
              <span>{erro}</span>
            </div>
          )}

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl shadow-sm text-sm font-semibold text-white bg-accent-600 hover:bg-accent-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-colors"
            >
              Salvar perfil
            </button>
            {salvo && (
              <p
                role="status"
                className="flex items-center gap-1.5 text-sm font-medium text-green-700"
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                Perfil salvo
              </p>
            )}
          </div>
        </form>

        <aside
          className="space-y-4 xl:sticky xl:top-6"
          aria-label="Prévia e progresso"
        >
          <div className="bg-primary-50 border border-primary-100 rounded-2xl p-4">
            <div className="flex justify-between items-center text-xs font-semibold mb-2">
              <span className="text-slate-700">Perfil preenchido</span>
              <span className="text-primary-600">{percentual}%</span>
            </div>
            <div
              className="w-full bg-white h-2 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={percentual}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Preenchimento do perfil"
            >
              <div
                className="bg-accent-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${percentual}%` }}
              />
            </div>
            <p className="text-xs text-slate-600 mt-3">
              Perfis completos aparecem melhor nas recomendações de
              compatibilidade.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-primary-600 mb-2">
              Como outros usuários veem você
            </h2>
            <PerfilCard
              somenteLeitura
              perfil={paraCard(
                role,
                `${currentUser?.nome}, ${TIPOS[role].rotulo.toLowerCase()}`,
                draft,
              )}
            />
          </div>
        </aside>
      </div>
    </>
  );
}
