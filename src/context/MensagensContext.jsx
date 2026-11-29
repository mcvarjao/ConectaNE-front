import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { MENSAGENS_SEED } from '../constants/mensagens';

const MensagensContext = createContext();
const CHAVE = '@ConectaNE:mensagens:v1';

/** { [perfilId]: [{ id, de, texto, em, lida }] } a partir do seed do tipo de conta. */
function criarInicial(role) {
  const seed = MENSAGENS_SEED[role] ?? {};
  return Object.fromEntries(
    Object.entries(seed).map(([perfilId, msgs]) => [
      perfilId,
      msgs.map(({ horasAtras, ...msg }, i) => ({
        id: `seed-${perfilId}-${i}`,
        ...msg,
        em: new Date(Date.now() - horasAtras * 3600 * 1000).toISOString(),
      })),
    ])
  );
}

const naoLida = (m) => m.de === 'outro' && !m.lida;

/**
 * Mensagens entre usuários conectados. Mock em localStorage, por usuário.
 * Com o backend: GET /conversas, GET/POST /conversas/:perfilId/mensagens (idealmente WebSocket para tempo real).
 */
export function MensagensProvider({ children }) {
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
  const inicial = useMemo(() => criarInicial(role), [role]);
  const conversas = todas[usuarioId] ?? inicial;

  const enviar = (perfilId, texto) =>
    setTodas((prev) => {
      const atual = prev[usuarioId] ?? inicial;
      const nova = { id: `m-${Date.now()}`, de: 'eu', texto, em: new Date().toISOString(), lida: true };
      return { ...prev, [usuarioId]: { ...atual, [perfilId]: [...(atual[perfilId] ?? []), nova] } };
    });

  const marcarComoLida = useCallback(
    (perfilId) =>
      setTodas((prev) => {
        const atual = prev[usuarioId] ?? inicial;
        const msgs = atual[perfilId];
        if (!msgs?.some(naoLida)) return prev;
        return { ...prev, [usuarioId]: { ...atual, [perfilId]: msgs.map((m) => ({ ...m, lida: true })) } };
      }),
    [usuarioId, inicial]
  );

  const naoLidasDe = (perfilId) => (conversas[perfilId] ?? []).filter(naoLida).length;
  const naoLidasTotal = Object.values(conversas).reduce((soma, msgs) => soma + msgs.filter(naoLida).length, 0);

  return (
    <MensagensContext.Provider value={{ conversas, enviar, marcarComoLida, naoLidasDe, naoLidasTotal }}>
      {children}
    </MensagensContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMensagens() {
  const context = useContext(MensagensContext);
  if (!context) throw new Error('useMensagens deve ser utilizado dentro de um MensagensProvider');
  return context;
}