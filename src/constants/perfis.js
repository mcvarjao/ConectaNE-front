/**
 * Perfis simulados do ecossistema (RF03). Substituir por GET /perfis quando o backend Java existir.
 * Campos por tipo:
 *  STARTUP:    valorBuscado
 *  INVESTIDOR: ticketMin, ticketMax
 *  MENTOR:     especialidades
 */
export const TIPOS = {
  STARTUP: { rotulo: 'Startup', plural: 'Startups' },
  INVESTIDOR: { rotulo: 'Investidor', plural: 'Investidores' },
  MENTOR: { rotulo: 'Mentor', plural: 'Mentores' },
};

export const SETORES = ['AgTech', 'Fintech', 'HealthTech', 'EdTech', 'CleanTech', 'Logística'];
export const ESTAGIOS = ['Pré-seed', 'Seed', 'Série A'];

export const PERFIS_MOCK = [
  {
    id: 'pf-1', tipo: 'STARTUP', nome: 'Sertão Bio', subtitulo: 'Ana Nascimento, fundadora',
    cidade: 'Recife', estado: 'PE', setores: ['AgTech'], estagios: ['Série A'], valorBuscado: 5000000,
    descricao: 'Insumos biológicos para a agricultura semiárida, reduzindo em 32% o custo de fertilização.',
  },
  {
    id: 'pf-2', tipo: 'STARTUP', nome: 'VivaSertão', subtitulo: 'Lívia Costa, fundadora',
    cidade: 'Fortaleza', estado: 'CE', setores: ['HealthTech'], estagios: ['Pré-seed'], valorBuscado: 800000,
    descricao: 'Telemedicina conectada a agentes comunitários, com 40 mil consultas no último trimestre.',
  },
  {
    id: 'pf-3', tipo: 'STARTUP', nome: 'Caatinga Energia', subtitulo: 'Tiago Medeiros, CEO',
    cidade: 'Natal', estado: 'RN', setores: ['CleanTech'], estagios: ['Seed'], valorBuscado: 2000000,
    descricao: 'Microgeração solar para pequenos produtores rurais, com financiamento embutido na conta de energia.',
  },
  {
    id: 'pf-4', tipo: 'STARTUP', nome: 'Cajuína Pay', subtitulo: 'Helena Rocha, cofundadora',
    cidade: 'Teresina', estado: 'PI', setores: ['Fintech'], estagios: ['Seed'], valorBuscado: 1500000,
    descricao: 'Pagamentos e conta digital para pequenos comércios de cidades do interior do Nordeste.',
  },
  {
    id: 'pf-5', tipo: 'STARTUP', nome: 'Mangue Labs', subtitulo: 'Davi Lacerda, fundador',
    cidade: 'Recife', estado: 'PE', setores: ['EdTech'], estagios: ['Pré-seed'], valorBuscado: 600000,
    descricao: 'Plataforma de cursos de programação em parceria com escolas técnicas públicas.',
  },
  {
    id: 'pf-6', tipo: 'STARTUP', nome: 'Raízes Logística', subtitulo: 'Camila Prado, CEO',
    cidade: 'Salvador', estado: 'BA', setores: ['Logística'], estagios: ['Seed'], valorBuscado: 1200000,
    descricao: 'Roteirização de entregas para cooperativas de agricultura familiar, com frete compartilhado.',
  },
  {
    id: 'pf-7', tipo: 'INVESTIDOR', nome: 'Maré Capital', subtitulo: 'Rafael Moura, sócio',
    cidade: 'Salvador', estado: 'BA', setores: ['Fintech', 'Logística'], estagios: ['Pré-seed', 'Seed'],
    ticketMin: 300000, ticketMax: 2000000,
    descricao: 'Fundo de venture capital focado em negócios de impacto que atendem cooperativas e pequenos comércios.',
  },
  {
    id: 'pf-8', tipo: 'INVESTIDOR', nome: 'Cais Angels', subtitulo: 'Carla Bezerra, investidora anjo',
    cidade: 'Recife', estado: 'PE', setores: ['Fintech', 'EdTech', 'HealthTech'], estagios: ['Pré-seed', 'Seed'],
    ticketMin: 100000, ticketMax: 500000,
    descricao: 'Rede de investidores anjo do Porto Digital que apoia fundadores no primeiro cheque e na estruturação da empresa.',
  },
  {
    id: 'pf-9', tipo: 'INVESTIDOR', nome: 'Xique-Xique Ventures', subtitulo: 'Henrique Alves, sócio',
    cidade: 'Fortaleza', estado: 'CE', setores: ['AgTech', 'CleanTech'], estagios: ['Seed', 'Série A'],
    ticketMin: 1000000, ticketMax: 6000000,
    descricao: 'Investe em tecnologia para o semiárido: agricultura, energia e uso eficiente da água.',
  },
  {
    id: 'pf-10', tipo: 'MENTOR', nome: 'Paula Siqueira', subtitulo: 'Mentora, ex-CFO de scale-up',
    cidade: 'Recife', estado: 'PE', setores: ['Fintech', 'Logística'], estagios: ['Pré-seed', 'Seed'],
    especialidades: ['Captação de investimento', 'Finanças', 'Valuation'],
    descricao: 'Ajuda fundadores a preparar a primeira rodada, desde o modelo financeiro até a conversa com investidores.',
  },
  {
    id: 'pf-11', tipo: 'MENTOR', nome: 'Jorge Tavares', subtitulo: 'Mentor, diretor comercial',
    cidade: 'Salvador', estado: 'BA', setores: ['AgTech', 'Logística', 'CleanTech'], estagios: ['Seed', 'Série A'],
    especialidades: ['Vendas B2B', 'Go-to-market', 'Parcerias'],
    descricao: 'Mais de 15 anos estruturando times comerciais e canais de venda para empresas de tecnologia.',
  },
  {
    id: 'pf-12', tipo: 'MENTOR', nome: 'Beatriz Cordeiro', subtitulo: 'Mentora, head de produto',
    cidade: 'Natal', estado: 'RN', setores: ['HealthTech', 'EdTech'], estagios: ['Pré-seed', 'Seed'],
    especialidades: ['Gestão de produto', 'Pesquisa com usuários', 'Validação de MVP'],
    descricao: 'Apoia startups em fase inicial a validar o problema com usuários reais antes de construir.',
  },
];

export const DISPONIBILIDADES = ['Até 2 horas por mês', 'Até 4 horas por mês', 'Mais de 4 horas por mês'];

/** Perfis preenchidos das contas de teste (ids de constants/data.js). */
export const PERFIS_USUARIOS_INICIAIS = {
  1: {
    nomeEntidade: 'Maré Capital', cidade: 'Recife', estado: 'PE',
    descricao: 'Invisto em negócios de impacto no Nordeste, com foco em crédito e inclusão financeira.',
    setores: ['Fintech', 'AgTech'], estagios: ['Pré-seed', 'Seed'], ticketMin: 300000, ticketMax: 2000000,
  },
  2: {
    nomeEntidade: 'Sertão Bio', cidade: 'Recife', estado: 'PE',
    descricao: 'Insumos biológicos para a agricultura semiárida, reduzindo em 32% o custo de fertilização.',
    setores: ['AgTech'], estagios: ['Série A'], valorBuscado: 5000000, site: 'https://sertaobio.example',
  },
};