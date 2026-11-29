/** Campos que contam para o percentual de preenchimento do perfil (RF02). */
const CAMPOS = {
  COMUM: ['foto', 'nomeEntidade', 'cidade', 'estado', 'descricao', 'setores', 'estagios'],
  STARTUP: ['valorBuscado', 'site'],
  INVESTIDOR: ['ticketMin', 'ticketMax'],
  MENTOR: ['especialidades', 'disponibilidade'],
};

const preenchido = (v) => {
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === 'number') return v > 0;
  return String(v ?? '').trim() !== '';
};

export function calcularPercentual(role, perfil) {
  const campos = [...CAMPOS.COMUM, ...(CAMPOS[role] ?? [])];
  const ok = campos.filter((c) => preenchido(perfil[c])).length;
  return Math.round((ok / campos.length) * 100);
}

export const PERFIL_VAZIO = {
  foto: '',
  nomeEntidade: '',
  descricao: '',
  cidade: '',
  estado: '',
  setores: [],
  estagios: [],
  valorBuscado: '',
  site: '',
  ticketMin: '',
  ticketMax: '',
  especialidades: [],
  disponibilidade: '',
};

const numero = (v) => (v === '' || v == null ? '' : Number(v));

/** Normaliza o que vem do formulário (strings) para o formato salvo. */
export function paraSalvar(draft) {
  return {
    ...draft,
    nomeEntidade: draft.nomeEntidade.trim(),
    descricao: draft.descricao.trim(),
    cidade: draft.cidade.trim(),
    site: draft.site.trim(),
    valorBuscado: numero(draft.valorBuscado),
    ticketMin: numero(draft.ticketMin),
    ticketMax: numero(draft.ticketMax),
  };
}

/** Converte o perfil salvo para o formato do formulário (campos de texto/número como string). */
export function paraFormulario(perfil) {
  return {
    ...PERFIL_VAZIO,
    ...perfil,
    valorBuscado: String(perfil.valorBuscado ?? ''),
    ticketMin: String(perfil.ticketMin ?? ''),
    ticketMax: String(perfil.ticketMax ?? ''),
  };
}

/** Monta um objeto no formato dos cards de Descobrir, para a prévia do próprio perfil. */
export function paraCard(role, nomeUsuario, draft) {
  const p = paraSalvar(draft);
  return {
    id: 'previa',
    tipo: role,
    nome: p.nomeEntidade || 'Seu nome',
    foto: p.foto,
    subtitulo: nomeUsuario,
    cidade: p.cidade || 'Cidade',
    estado: p.estado || 'UF',
    descricao: p.descricao || 'Sua apresentação aparecerá aqui.',
    setores: p.setores,
    estagios: p.estagios,
    valorBuscado: p.valorBuscado,
    ticketMin: p.ticketMin,
    ticketMax: p.ticketMax,
    especialidades: p.especialidades,
  };
}