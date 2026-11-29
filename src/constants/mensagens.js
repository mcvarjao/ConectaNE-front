/**
 * Conversas simuladas por tipo de conta, só com perfis que já estão em "Conectados" (ver constants/conexoes.js).
 * de: 'eu' | 'outro'. lida só importa para mensagens de 'outro'.
 */
export const MENSAGENS_SEED = {
  STARTUP: {
    'pf-12': [
      { de: 'outro', texto: 'Oi! Aceitei sua conexão. Que tal começarmos entendendo quem são seus usuários hoje?', horasAtras: 118, lida: true },
      { de: 'eu', texto: 'Oi, Beatriz! Obrigada. Temos entrevistas marcadas para esta semana.', horasAtras: 117 },
      { de: 'outro', texto: 'Ótimo. Quando tiver os resultados, me manda que revisamos as perguntas juntas.', horasAtras: 4, lida: false },
    ],
    'pf-7': [
      { de: 'eu', texto: 'Olá, Rafael! Vi que a Maré investe em fintechs. Posso te enviar nosso deck?', horasAtras: 95 },
      { de: 'outro', texto: 'Pode sim. Manda por aqui mesmo.', horasAtras: 90, lida: true },
    ],
  },
  INVESTIDOR: {
    'pf-2': [
      { de: 'outro', texto: 'Obrigada pelo interesse! Podemos marcar uma conversa esta semana?', horasAtras: 99, lida: true },
      { de: 'eu', texto: 'Claro. Terça à tarde funciona?', horasAtras: 98 },
      { de: 'outro', texto: 'Funciona! Envio o convite hoje.', horasAtras: 2, lida: false },
    ],
    'pf-6': [
      { de: 'eu', texto: 'Camila, gostei da proposta de frete compartilhado.', horasAtras: 148 },
      { de: 'outro', texto: 'Que bom! Posso te mostrar os números do último trimestre.', horasAtras: 146, lida: true },
    ],
  },
  MENTOR: {
    'pf-6': [
      { de: 'eu', texto: 'Olá, Camila! Posso ajudar com a estratégia de entrada no mercado.', horasAtras: 70 },
      { de: 'outro', texto: 'Seria ótimo. Quais horários você tem disponíveis?', horasAtras: 6, lida: false },
    ],
  },
};