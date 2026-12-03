import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { api } from "../services/api";
import { PERFIL_VAZIO, calcularPercentual } from "../utils/perfil";

const PerfilContext = createContext();

export function PerfilProvider({ children }) {
  const { currentUser } = useAuth();
  const [dadosPerfil, setDadosPerfil] = useState(null);
  const id = currentUser?.id;

  useEffect(() => {
    let ativo = true;
    setDadosPerfil(null);

    if (id) {
      api
        .buscarPerfil(id)
        .then((dados) => {
          if (ativo) setDadosPerfil(dados);
        })
        .catch(console.error);
    }

    return () => {
      ativo = false;
    };
  }, [id]);

  const dados = dadosPerfil || currentUser || {};

  const perfil = {
    ...PERFIL_VAZIO,
    ...dados,
    setores: dados.setores || [],
    estagios: dados.estagios || [],
    especialidades: dados.especialidades || [],
  };

  const percentual = calcularPercentual(currentUser?.role, perfil);

  const salvar = async (novosDados) => {
    if (!id) throw new Error("Usuário não autenticado");

    const atualizado = await api.atualizarPerfil(id, {
      ...novosDados,
      percentualPerfil: calcularPercentual(currentUser?.role, novosDados),
    });

    setDadosPerfil(atualizado);
    return atualizado;
  };

  return (
    <PerfilContext.Provider value={{ perfil, percentual, salvar }}>
      {children}
    </PerfilContext.Provider>
  );
}

export function usePerfil() {
  const context = useContext(PerfilContext);

  if (!context) {
    throw new Error("usePerfil deve ser utilizado dentro de um PerfilProvider");
  }

  return context;
}
