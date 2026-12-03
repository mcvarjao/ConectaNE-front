import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import { useConexoes } from "./ConexoesContext";
import { api } from "../services/api";

const MensagensContext = createContext();

const naoLida = (m) => m.de === "outro" && !m.lida;

export function MensagensProvider({ children }) {
  const { currentUser } = useAuth();
  const { conectados } = useConexoes();

  const usuarioId = currentUser?.id;
  const [conversas, setConversas] = useState({});

  const ids = conectados
    .map((c) => c.perfilId)
    .sort()
    .join(",");

  const carregar = useCallback(async () => {
    if (!usuarioId || !ids) {
      setConversas({});
      return;
    }

    const registros = await Promise.all(
      ids.split(",").map(async (perfilId) => {
        const dados = await api.buscarConversa(usuarioId, perfilId);

        const mensagens = dados.map((m) => ({
          id: m.id,
          de: String(m.remetente.id) === String(usuarioId) ? "eu" : "outro",
          texto: m.texto,
          em: m.enviadaEm,
          lida: m.lida,
        }));

        return [perfilId, mensagens];
      }),
    );

    setConversas(Object.fromEntries(registros));
  }, [usuarioId, ids]);

  useEffect(() => {
    setConversas({});
    carregar().catch(console.error);

    const timer = setInterval(() => {
      carregar().catch(console.error);
    }, 3000);

    return () => clearInterval(timer);
  }, [carregar]);

  const enviar = async (perfilId, texto) => {
    try {
      await api.enviarMensagem(Number(usuarioId), Number(perfilId), texto);

      await carregar();
    } catch (err) {
      alert(err.message);
    }
  };

  const marcarComoLida = useCallback(
    async (perfilId) => {
      try {
        const mensagens = conversas[perfilId] || [];
        const pendentes = mensagens.filter(naoLida);

        if (!pendentes.length) return;

        await Promise.all(pendentes.map((m) => api.marcarMensagemLida(m.id)));

        await carregar();
      } catch (err) {
        console.error(err);
      }
    },
    [conversas, carregar],
  );

  const naoLidasDe = (perfilId) =>
    (conversas[perfilId] || []).filter(naoLida).length;

  const naoLidasTotal = Object.values(conversas).reduce(
    (total, msgs) => total + msgs.filter(naoLida).length,
    0,
  );

  return (
    <MensagensContext.Provider
      value={{
        conversas,
        enviar,
        marcarComoLida,
        naoLidasDe,
        naoLidasTotal,
      }}
    >
      {children}
    </MensagensContext.Provider>
  );
}

export function useMensagens() {
  const context = useContext(MensagensContext);

  if (!context) throw new Error("MensagensProvider não encontrado");

  return context;
}
