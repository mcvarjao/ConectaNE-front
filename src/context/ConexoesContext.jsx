import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import { useAuth } from "./AuthContext";
import { api } from "../services/api";

const ConexoesContext = createContext();

export function ConexoesProvider({ children }) {
  const { currentUser } = useAuth();
  const usuarioId = currentUser?.id;
  const [lista, setLista] = useState([]);

  const carregar = useCallback(async () => {
    if (!usuarioId) return;

    const dados = await api.listarConexoes(usuarioId);
    setLista(dados);
  }, [usuarioId]);

  useEffect(() => {
    setLista([]);
    if (!usuarioId) return;

    carregar().catch(console.error);

    const timer = setInterval(() => {
      carregar().catch(console.error);
    }, 5000);

    return () => clearInterval(timer);
  }, [usuarioId, carregar]);

  const registro = useMemo(() => {
    const enviadas = {};
    const recebidas = {};

    lista.forEach((c) => {
      const enviada = String(c.solicitante.id) === String(usuarioId);

      const perfilId = String(enviada ? c.destinatario.id : c.solicitante.id);

      const destino = enviada ? enviadas : recebidas;

      destino[perfilId] = {
        id: c.id,
        status: c.status,
        em: c.criadoEm,
        mensagem: c.mensagem,
      };
    });

    return { enviadas, recebidas };
  }, [lista, usuarioId]);

  const solicitar = async (perfilId) => {
    try {
      await api.solicitarConexao(Number(usuarioId), Number(perfilId));
      await carregar();
    } catch (err) {
      alert(err.message);
    }
  };

  const responder = async (perfilId, status) => {
    try {
      const conexao = registro.recebidas[perfilId];
      if (!conexao) return;

      await api.atualizarStatusConexao(conexao.id, status);
      await carregar();
    } catch (err) {
      alert(err.message);
    }
  };

  const cancelar = async (perfilId) => {
    try {
      const conexao = registro.enviadas[perfilId];
      if (!conexao) return;

      await api.atualizarStatusConexao(conexao.id, "RECUSADA");
      await carregar();
    } catch (err) {
      alert(err.message);
    }
  };

  const conectados = useMemo(() => {
    const mapa = new Map();

    Object.entries(registro.enviadas).forEach(([id, c]) => {
      if (c.status === "ACEITA") mapa.set(id, c.em);
    });

    Object.entries(registro.recebidas).forEach(([id, c]) => {
      if (c.status === "ACEITA") mapa.set(id, c.em);
    });

    return [...mapa.entries()].map(([perfilId, em]) => ({
      perfilId,
      em,
    }));
  }, [registro]);

  const pendentesRecebidas = Object.values(registro.recebidas).filter(
    (c) => c.status === "PENDENTE",
  ).length;

  const statusCom = (perfilId) => {
    perfilId = String(perfilId);

    if (conectados.some((c) => c.perfilId === perfilId)) return "CONECTADO";

    if (registro.enviadas[perfilId]?.status === "PENDENTE") return "ENVIADA";

    if (registro.recebidas[perfilId]?.status === "PENDENTE") return "RECEBIDA";

    if (registro.enviadas[perfilId]?.status === "RECUSADA") return "RECUSADA";

    return null;
  };

  return (
    <ConexoesContext.Provider
      value={{
        enviadas: registro.enviadas,
        recebidas: registro.recebidas,
        conectados,
        pendentesRecebidas,
        statusCom,
        solicitar,
        cancelar,
        responder,
      }}
    >
      {children}
    </ConexoesContext.Provider>
  );
}

export function useConexoes() {
  const context = useContext(ConexoesContext);

  if (!context) throw new Error("ConexoesProvider não encontrado");

  return context;
}
