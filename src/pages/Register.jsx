import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Rocket,
  DollarSign,
  Award,
  ArrowRight,
  User,
  Mail,
  Lock,
  MapPin,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ESTADOS_NORDESTE } from "../constants/data";
import AuthShell from "../components/AuthShell";
import CampoTexto from "../components/CampoTexto";

const PERFIS = [
  { valor: "STARTUP", rotulo: "Startup", icone: Rocket },
  { valor: "INVESTIDOR", rotulo: "Investidor", icone: DollarSign },
  { valor: "MENTOR", rotulo: "Mentor", icone: Award },
];

const CAMPO_ENTIDADE = {
  STARTUP: { rotulo: "Nome da startup", exemplo: "Ex: Sertão Bio" },
  INVESTIDOR: { rotulo: "Nome do fundo ou tese", exemplo: "Ex: Maré Capital" },
  MENTOR: { rotulo: "Área de mentoria", exemplo: "Ex: Finanças e captação" },
};

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [role, setRole] = useState("STARTUP");
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    estado: "PE",
    nomeEntidade: "",
  });
  const [erro, setErro] = useState("");

  const atualizar = (campo) => (e) =>
    setFormData({ ...formData, [campo]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    try {
      await register({ ...formData, role });
      navigate("/dashboard");
    } catch (err) {
      setErro(err.message);
    }
  };
  return (
    <AuthShell
      titulo="Crie sua conta"
      subtitulo="Escolha como você atua no ecossistema."
      largura="sm:max-w-xl"
    >
      {erro && (
        <div
          role="alert"
          className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700"
        >
          <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
          <span>{erro}</span>
        </div>
      )}

      {/* Tipo de usuário (RF01) */}
      <div
        role="radiogroup"
        aria-label="Tipo de conta"
        className="grid grid-cols-3 gap-3 mb-6"
      >
        {PERFIS.map(({ valor, rotulo, icone: Icone }) => {
          const ativo = role === valor;
          return (
            <button
              key={valor}
              type="button"
              role="radio"
              aria-checked={ativo}
              onClick={() => setRole(valor)}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                ativo
                  ? "border-primary-600 bg-primary-50 text-primary-600 font-bold shadow-sm"
                  : "border-slate-200 hover:bg-slate-50 text-slate-600"
              }`}
            >
              <Icone size={20} className="mb-1" aria-hidden="true" />
              <span className="text-xs">{rotulo}</span>
            </button>
          );
        })}
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <CampoTexto
          label="Nome completo"
          icon={User}
          type="text"
          required
          autoComplete="name"
          placeholder="Ex: Carlos Santos"
          value={formData.nome}
          onChange={atualizar("nome")}
        />

        <CampoTexto
          label={CAMPO_ENTIDADE[role].rotulo}
          type="text"
          required
          placeholder={CAMPO_ENTIDADE[role].exemplo}
          value={formData.nomeEntidade}
          onChange={atualizar("nomeEntidade")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CampoTexto
            label="E-mail"
            icon={Mail}
            type="email"
            required
            autoComplete="email"
            placeholder="email@exemplo.com"
            value={formData.email}
            onChange={atualizar("email")}
          />

          <CampoTexto label="Estado de atuação" icon={MapPin}>
            {(id, classe) => (
              <select
                id={id}
                className={`${classe} bg-white`}
                value={formData.estado}
                onChange={atualizar("estado")}
              >
                {ESTADOS_NORDESTE.map((uf) => (
                  <option key={uf.sigla} value={uf.sigla}>
                    {uf.nome}
                  </option>
                ))}
              </select>
            )}
          </CampoTexto>
        </div>

        <CampoTexto
          label="Senha"
          icon={Lock}
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Mínimo de 8 caracteres"
          value={formData.senha}
          onChange={atualizar("senha")}
        />

        <button
          type="submit"
          className="w-full flex justify-center items-center gap-2 py-2.5 px-4 rounded-xl shadow-sm text-sm font-semibold text-white bg-accent-600 hover:bg-accent-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-colors mt-2"
        >
          Criar conta
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Já tem uma conta?{" "}
        <Link
          to="/login"
          className="font-semibold text-accent-600 hover:text-accent-700"
        >
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
