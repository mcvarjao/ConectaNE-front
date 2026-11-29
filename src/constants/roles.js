/** Textos e comportamento por tipo de usuário (RF01/RF02). */
export const ROLES = {
  STARTUP: {
    label: 'Startup',
    subtituloPainel: 'Investidores e mentores alinhados ao seu negócio no Nordeste.',
    tituloMatches: 'Investidores e mentores para você',
    dicaPerfil: 'Adicione segmento, estágio e valor buscado para melhorar as recomendações.',
    cta: 'Encontrar investidores',
  },
  INVESTIDOR: {
    label: 'Investidor',
    subtituloPainel: 'Novas startups alinhadas à sua tese de investimento no Nordeste.',
    tituloMatches: 'Startups para você',
    dicaPerfil: 'Adicione sua tese e faixa de investimento para melhorar as recomendações.',
    cta: 'Explorar startups',
  },
  MENTOR: {
    label: 'Mentor',
    subtituloPainel: 'Startups que podem se beneficiar da sua experiência.',
    tituloMatches: 'Startups para mentorar',
    dicaPerfil: 'Adicione suas áreas de especialidade e disponibilidade para melhorar as recomendações.',
    cta: 'Encontrar startups',
  },
};

export const roleConfig = (role) => ROLES[role] ?? ROLES.STARTUP;