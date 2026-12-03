export function converterPerfis(usuarios = []) {
  return usuarios.map((u) => ({
    ...u,
    id: String(u.id),
    tipo: u.role,
    nome: u.nomeEntidade || u.nome,
    setores: u.setores || [],
    estagios: u.estagios || [],
    especialidades: u.especialidades || [],
  }));
}
