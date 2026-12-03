import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";

// Provedores de Contexto Global
import { AuthProvider, useAuth } from "./context/AuthContext";
import { PerfilProvider } from "./context/PerfilContext";
import { ConexoesProvider } from "./context/ConexoesContext";
import { MensagensProvider } from "./context/MensagensContext";

// Páginas Públicas
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// Páginas Privadas (Navegação Lateral e Topo)
import Dashboard from "./pages/Dashboard";
import Descobrir from "./pages/Descobrir";
import Compatibilidades from "./pages/Compatibilidades";
import Conexoes from "./pages/Conexoes";
import Mensagens from "./pages/Mensagens";
import MeuPerfil from "./pages/MeuPerfil";
import Notificacoes from "./pages/Notificacoes";
import Configuracoes from "./pages/Configuracoes";
import EmBreve from "./pages/EmBreve";

// Componente de proteção de rotas autenticadas (RNF01)
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <AuthProvider>
      <PerfilProvider>
        <ConexoesProvider>
          <MensagensProvider>
            <BrowserRouter>
              <Routes>
                {/* Redirecionamento inicial */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Rotas Públicas */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Rotas Autenticadas Principais */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/descobrir"
                  element={
                    <ProtectedRoute>
                      <Descobrir />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/compatibilidades"
                  element={
                    <ProtectedRoute>
                      <Compatibilidades />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/conexoes"
                  element={
                    <ProtectedRoute>
                      <Conexoes />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/mensagens"
                  element={
                    <ProtectedRoute>
                      <Mensagens />
                    </ProtectedRoute>
                  }
                />

                {/* Rotas Acessadas pelo Menu Superior (Header) */}
                <Route
                  path="/meu-perfil"
                  element={
                    <ProtectedRoute>
                      <MeuPerfil />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/notificacoes"
                  element={
                    <ProtectedRoute>
                      <Notificacoes />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/configuracoes"
                  element={
                    <ProtectedRoute>
                      <Configuracoes />
                    </ProtectedRoute>
                  }
                />

                {/* Rota auxiliar para funcionalidades futuras */}
                <Route
                  path="/em-breve"
                  element={
                    <ProtectedRoute>
                      <EmBreve />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback para rotas inexistentes */}
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
            </BrowserRouter>
          </MensagensProvider>
        </ConexoesProvider>
      </PerfilProvider>
    </AuthProvider>
  );
}
