import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { PERFIS_USUARIOS_INICIAIS } from '../constants/perfis';
import { PERFIL_VAZIO, calcularPercentual } from '../utils/perfil';

const PerfilContext = createContext();
const CHAVE = '@ConectaNE:perfis';

/**
 * Perfil do usuário logado (RF02), salvo por usuário em localStorage (mock).
 * Com o backend: GET/PUT /perfil/me.
 */
export function PerfilProvider({ children }) {
  const { currentUser } = useAuth();
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAVE)) ?? {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(todos));
  }, [todos]);

  const id = currentUser?.id;
  const perfil = {
    ...PERFIL_VAZIO,
    nomeEntidade: currentUser?.nomeEntidade ?? '',
    estado: currentUser?.estado ?? '',
    ...(todos[id] ?? PERFIS_USUARIOS_INICIAIS[id] ?? {}),
  };
  const percentual = calcularPercentual(currentUser?.role, perfil);

  const salvar = (dados) => setTodos((prev) => ({ ...prev, [id]: dados }));

  return (
    <PerfilContext.Provider value={{ perfil, percentual, salvar }}>{children}</PerfilContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePerfil() {
  const context = useContext(PerfilContext);
  if (!context) throw new Error('usePerfil deve ser utilizado dentro de um PerfilProvider');
  return context;
}