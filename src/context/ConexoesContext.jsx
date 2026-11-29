import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { CONEXOES_SEED } from '../constants/conexoes';

const ConexoesContext = createContext();
const CHAVE = '@ConectaNE:conexoes:v2';

const agora = () => new Date().toISOString();

/** Converte o seed em { enviadas: { [perfilId]: {status, em, mensagem?} }, recebidas: {...} } */
function criarRegistroInicial(role) {
  const seed = CONEXOES_SEED[role] ?? { recebidas: [], enviadas: [] };
  const converter = (lista) =>
    Object.fromEntries(
      lista.map(({ perfilId, horasAtras, ...resto }) => [
        perfilId,
        { ...resto, em: new Date(Date.now() - horasAtras * 3600 * 1000).toISOString() },
      ])
    );
  return { enviadas: converter(seed.enviadas), recebidas: converter(seed.recebidas) };
}

/**
 * Conexões do usuário logado (RF06): interesses enviados e recebidos.
 * Mock em localStorage. Com o backend: /conexoes (GET, POST, PATCH, DELETE).
 */
export function ConexoesProvider({ children }) {
  const { currentUser } = useAuth();
  const [todas, setTodas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAVE)) ?? {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(todas));
  }, [todas]);

  const usuarioId = currentUser?.id;
  const role = currentUser?.role;
  const inicial = useMemo(() => criarRegistroInicial(role), [role]);
  const registro = todas[usuarioId] ?? inicial;

  const alterar = (fn) =>
    setTodas((prev) => ({ ...prev, [usuarioId]: fn(prev[usuarioId] ?? inicial) }));

  const solicitar = (perfilId) =>
    alterar((r) => ({ ...r, enviadas: { ...r.enviadas, [perfilId]: { status: 'PENDENTE', em: agora() } } }));

const cancelar = (perfilId) =>
  alterar((r) => ({
    ...r,
    enviadas: Object.fromEntries(Object.entries(r.enviadas).filter(([id]) => id !== perfilId)),
  }));

  const responder = (perfilId, status) =>
    alterar((r) => ({
      ...r,
      recebidas: { ...r.recebidas, [perfilId]: { ...r.recebidas[perfilId], status, respondidaEm: agora() } },
    }));

  const conectados = useMemo(() => {
    const mapa = new Map();
    Object.entries(registro.enviadas).forEach(([id, c]) => c.status === 'ACEITA' && mapa.set(id, c.respondidaEm ?? c.em));
    Object.entries(registro.recebidas).forEach(([id, c]) => c.status === 'ACEITA' && mapa.set(id, c.respondidaEm ?? c.em));
    return [...mapa.entries()].map(([perfilId, em]) => ({ perfilId, em }));
  }, [registro]);

  const pendentesRecebidas = Object.values(registro.recebidas).filter((c) => c.status === 'PENDENTE').length;

  /** CONECTADO | ENVIADA | RECEBIDA | RECUSADA | null (situação do usuário logado com esse perfil) */
  const statusCom = (perfilId) => {
    if (conectados.some((c) => c.perfilId === perfilId)) return 'CONECTADO';
    if (registro.enviadas[perfilId]?.status === 'PENDENTE') return 'ENVIADA';
    if (registro.recebidas[perfilId]?.status === 'PENDENTE') return 'RECEBIDA';
    if (registro.enviadas[perfilId]?.status === 'RECUSADA') return 'RECUSADA';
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

// eslint-disable-next-line react-refresh/only-export-components
export function useConexoes() {
  const context = useContext(ConexoesContext);
  if (!context) throw new Error('useConexoes deve ser utilizado dentro de um ConexoesProvider');
  return context;
}