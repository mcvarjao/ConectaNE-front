
import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();
const CHAVE = '@ConectaNE:currentUser:api';

function normalizarUsuario(usuario) {
  const { senha: _senha, ...dados } = usuario;

  return {
    ...dados,
    id: String(dados.id),
    avatar: dados.foto || '',
  };
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAVE));
    } catch {
      return null;
    }
  });

  const carregarUsuarios = async () => {
    const dados = await api.listarPerfis();
    setUsers(dados.map(normalizarUsuario));
  };

  useEffect(() => {
    localStorage.removeItem('@ConectaNE:users');
    localStorage.removeItem('@ConectaNE:currentUser');
    carregarUsuarios().catch(console.error);
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(CHAVE, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(CHAVE);
    }
  }, [currentUser]);

  const login = async (email, senha) => {
    const dados = await api.login(email.trim().toLowerCase(), senha);
    const usuario = normalizarUsuario(dados);

    setCurrentUser(usuario);
    return usuario;
  };

  const register = async (dadosFormulario) => {
    const dados = await api.register({
      ...dadosFormulario,
      email: dadosFormulario.email.trim().toLowerCase(),
      percentualPerfil: 70,
    });

    const usuario = normalizarUsuario(dados);

    setCurrentUser(usuario);
    setUsers((prev) => [...prev, usuario]);

    return usuario;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ users, currentUser, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider');
  }

  return context;
}
