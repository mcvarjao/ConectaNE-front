import { useConexoes } from '../context/ConexoesContext';
export function gerarCompatibilidades(usuario, usuarios = []) {
  if (!usuario) return [];

  return usuarios
    .filter(
      (p) => String(p.id) !== String(usuario.id) && p.role !== usuario.role,
    )
    .map((p) => {
      const motivos = [];
      let match = 0;

      const setoresComuns = (usuario.setores || []).filter((s) =>
        (p.setores || []).includes(s),
      );

      const estagiosComuns = (usuario.estagios || []).filter((e) =>
        (p.estagios || []).includes(e),
      );

      if (setoresComuns.length) {
        match += 40;
        motivos.push("Setores compatíveis");
      }

      if (estagiosComuns.length) {
        match += 25;
        motivos.push("Estágios compatíveis");
      }

      if (usuario.estado && usuario.estado === p.estado) {
        match += 20;
        motivos.push("Mesmo estado");
      }

      const startup =
        usuario.role === "STARTUP" ? usuario : p.role === "STARTUP" ? p : null;

      const investidor =
        usuario.role === "INVESTIDOR"
          ? usuario
          : p.role === "INVESTIDOR"
            ? p
            : null;

      if (
        startup &&
        investidor &&
        startup.valorBuscado > 0 &&
        investidor.ticketMin != null &&
        investidor.ticketMax != null &&
        startup.valorBuscado >= investidor.ticketMin &&
        startup.valorBuscado <= investidor.ticketMax
      ) {
        match += 15;
        motivos.push("Investimento compatível");
      }

      return {
        id: String(p.id),
        nome: p.nomeEntidade || p.nome,
        responsavel: p.nome,
        avatar: p.foto || undefined,
        descricao: p.descricao || "Perfil do ecossistema",
        setor: p.setores?.[0] || "Não informado",
        estagio: p.estagios?.[0] || "Não informado",
        localizacao: [p.cidade, p.estado].filter(Boolean).join(", "),
        categoriaFiltro: p.setores?.[0] || "Outros",
        match,
        motivos: motivos.length
          ? motivos
          : ["Nenhum critério em comum identificado"],
      };
    })
    .sort((a, b) => b.match - a.match);
}
