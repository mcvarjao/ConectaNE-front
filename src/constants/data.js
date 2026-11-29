/**
 * @file data.js
 * Centralização de dados simulados do ecossistema ConectaNE.
 * Evita valores em código dispersos (hardcoded) nas páginas e componentes.
 */

// Utilizadores padrão para validação local de sessão
export const USUARIOS_INICIAIS = [
  {
    id: '1',
    nome: 'Marina Lima',
    email: 'marina@invest.com',
    senha: '12345678',
    role: 'INVESTIDOR',
    nomeEntidade: 'Maré Capital',
    estado: 'PE',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    percentualPerfil: 80,
  },
  {
    id: '2',
    nome: 'Ana Beatriz',
    email: 'ana@sertaobio.com',
    senha: '12345678',
    role: 'STARTUP',
    nomeEntidade: 'Sertão Bio',
    estado: 'PE',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    percentualPerfil: 95,
  }
];

// Oportunidades e sugestões do algoritmo de matchmaking (RF04)
export const OPORTUNIDADES_MATCH = [
  {
    id: 'op-1',
    nome: 'Sertão Bio',
    responsavel: 'Ana Nascimento',
    match: 92,
    setor: 'AgTech',
    categoriaFiltro: 'AgTech',
    estagio: 'Série A',
    localizacao: 'Recife · PE',
    descricao: 'Insumos biológicos para a agricultura semiárida, reduzindo em 32% o custo de fertilização.',
    motivos: ['Setor alinhado', 'Ticket ideal'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
  },
  {
    id: 'op-2',
    nome: 'Maré Capital',
    responsavel: 'Rafael Moura',
    match: 87,
    setor: 'Fintech',
    categoriaFiltro: 'Fintech',
    estagio: 'Seed',
    localizacao: 'Salvador · BA',
    descricao: 'Crédito inteligente para cooperativas costeiras, com mais de 1.200 famílias atendidas.',
    motivos: ['Tese aderente', 'Tração comprovada'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    id: 'op-3',
    nome: 'VivaSertão',
    responsavel: 'Lívia Costa',
    match: 84,
    setor: 'HealthTech',
    categoriaFiltro: 'HealthTech',
    estagio: 'Pré-seed',
    localizacao: 'Fortaleza · CE',
    descricao: 'Telemedicina conectada a agentes comunitários, com 40 mil consultas no último trimestre.',
    motivos: ['Equipe experiente', 'Mercado crescente'],
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150'
  }
];

// Estados do Nordeste atendidos pelo escopo territorial da plataforma
export const ESTADOS_NORDESTE = [
  { sigla: 'PE', nome: 'Pernambuco (PE)' },
  { sigla: 'BA', nome: 'Bahia (BA)' },
  { sigla: 'CE', nome: 'Ceará (CE)' },
  { sigla: 'PB', nome: 'Paraíba (PB)' },
  { sigla: 'RN', nome: 'Rio Grande do Norte (RN)' },
  { sigla: 'AL', nome: 'Alagoas (AL)' },
  { sigla: 'SE', nome: 'Sergipe (SE)' },
  { sigla: 'MA', nome: 'Maranhão (MA)' },
  { sigla: 'PI', nome: 'Piauí (PI)' }
];