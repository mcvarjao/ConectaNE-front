import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, ArrowRight, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthShell from "../components/AuthShell";
import CampoTexto from "../components/CampoTexto";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    try {
      await login(formData.email, formData.senha);
      navigate("/dashboard");
    } catch (err) {
      setErro(err.message);
    }
  };

  return (
    <AuthShell
      titulo="Entrar no ConectaNE"
      subtitulo="Conecte-se a startups, investidores e mentores do Nordeste."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        {erro && (
          <div
            role="alert"
            className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700"
          >
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
            <span>{erro}</span>
          </div>
        )}

        <CampoTexto
          label="E-mail"
          icon={Mail}
          type="email"
          required
          autoComplete="email"
          placeholder="exemplo@startup.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <CampoTexto
          label="Senha"
          icon={Lock}
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          value={formData.senha}
          onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
        />

        <div className="text-right text-sm">
          <Link
            to="/forgot-password"
            className="font-medium text-accent-600 hover:text-accent-700"
          >
            Esqueci minha senha
          </Link>
        </div>

        <button
          type="submit"
          className="w-full flex justify-center items-center gap-2 py-2.5 px-4 rounded-xl shadow-sm text-sm font-semibold text-white bg-accent-600 hover:bg-accent-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-colors"
        >
          Entrar
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Ainda não tem conta?{" "}
        <Link
          to="/register"
          className="font-semibold text-accent-600 hover:text-accent-700"
        >
          Criar conta
        </Link>
      </p>
    </AuthShell>
  );
}
