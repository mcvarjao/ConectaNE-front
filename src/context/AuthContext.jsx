import { createContext, useContext, useState, useEffect } from 'react';
import { USUARIOS_INICIAIS } from '../constants/data';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Inicialização com tolerância a recargas de página
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('@ConectaNE:users');
    return saved ? JSON.parse(saved) : USUARIOS_INICIAIS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('@ConectaNE:currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('@ConectaNE:users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('@ConectaNE:currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('@ConectaNE:currentUser');
    }
  }, [currentUser]);

  // Regra de Autenticação (RF01)
  const login = (email, senha) => {
    const user = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.senha === senha
    );
    if (!user) {
      throw new Error('Credenciais inválidas. Verifique o seu e-mail e palavra-passe.');
    }
    setCurrentUser(user);
    return user;
  };

  // Regra de Registo de Novo Utilizador (Startup, Investidor ou Mentor)
  const register = (dadosFormulario) => {
    const existe = users.some(
      (u) => u.email.toLowerCase() === dadosFormulario.email.trim().toLowerCase()
    );
    if (existe) {
      throw new Error('Já existe uma conta cadastrada com este endereço de e-mail.');
    }

    const novoUtilizador = {
      ...dadosFormulario,
      id: `usr-${Date.now()}`,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      percentualPerfil: 70
    };

    setUsers((prev) => [...prev, novoUtilizador]);
    setCurrentUser(novoUtilizador);
    return novoUtilizador;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ users, currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider');
  }
  return context;
}