/**
 * @file formatadores.js
 * Utilitários de formatação de datas, moeda, tempo relativo e normalização de texto
 * para busca e filtragem no ecossistema ConectaNE (RF05).
 */

// 1. Normaliza texto para filtros de busca (remove acentos e converte para minúsculas)
export function normalizar(texto) {
  if (!texto) return '';
  return texto
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

// 2. Formata data e hora no padrão local (ex: "08/10 14:02")
export function formatarDataHora(dataEntrada) {
  if (!dataEntrada) return '';

  const data = typeof dataEntrada === 'string' ? new Date(dataEntrada) : dataEntrada;

  if (isNaN(data.getTime())) {
    return String(dataEntrada);
  }

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(data);
}

// 3. Formata tempo decorrido relativo (ex: "há 8 min", "há 2 h", "ontem")
export function tempoRelativo(dataEntrada) {
  if (!dataEntrada) return '';

  if (typeof dataEntrada === 'string' && (dataEntrada.includes('há') || dataEntrada.toLowerCase() === 'ontem')) {
    return dataEntrada;
  }

  const data = typeof dataEntrada === 'string' ? new Date(dataEntrada) : dataEntrada;
  if (isNaN(data.getTime())) return String(dataEntrada);

  const agora = new Date();
  const diferencaSegundos = Math.floor((agora - data) / 1000);

  if (diferencaSegundos < 60) return 'agora mesmo';
  if (diferencaSegundos < 3600) return `há ${Math.floor(diferencaSegundos / 60)} min`;
  if (diferencaSegundos < 86400) return `há ${Math.floor(diferencaSegundos / 3600)} h`;
  if (diferencaSegundos < 172800) return 'ontem';

  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' }).format(data);
}

// 4. Formata valores monetários em formato Real (R$)
export function formatarMoeda(valor) {
  if (typeof valor !== 'number') return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

// 5. Formatação flexível para cartões de perfil (PerfilCard.jsx)
export function formatarValor(valor) {
  if (valor === undefined || valor === null || valor === '') return 'R$ 0,00';
  if (typeof valor === 'string') {
    const numeroLimpo = Number(valor.replace(/[^0-9.-]+/g, ''));
    if (!isNaN(numeroLimpo) && valor.trim() !== '') {
      return formatarMoeda(numeroLimpo);
    }
    return valor;
  }
  return formatarMoeda(valor);
}