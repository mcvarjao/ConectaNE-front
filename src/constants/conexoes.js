/**
 * Conexões simuladas para demonstração (RF06). Substituir por GET /conexoes quando o backend existir.
 * status: PENDENTE | ACEITA | RECUSADA
 */
export const CONEXOES_SEED = {
  STARTUP: {
    recebidas: [
      { perfilId: 'pf-8', status: 'PENDENTE', horasAtras: 3, mensagem: 'Vi o perfil da sua startup e gostaria de conversar sobre uma rodada pré-seed.' },
      { perfilId: 'pf-10', status: 'PENDENTE', horasAtras: 26, mensagem: 'Posso ajudar a preparar o material e o modelo financeiro para falar com investidores.' },
      { perfilId: 'pf-12', status: 'ACEITA', horasAtras: 120, mensagem: 'Vamos validar o seu MVP com usuários reais?' },
    ],
    enviadas: [
      { perfilId: 'pf-7', status: 'ACEITA', horasAtras: 96 },
      { perfilId: 'pf-9', status: 'PENDENTE', horasAtras: 50 },
    ],
  },
  INVESTIDOR: {
    recebidas: [
      { perfilId: 'pf-1', status: 'PENDENTE', horasAtras: 5, mensagem: 'Estamos abrindo uma rodada Série A e o seu perfil combina com a nossa proposta.' },
      { perfilId: 'pf-4', status: 'PENDENTE', horasAtras: 30, mensagem: 'Gostaríamos de apresentar nossa tração em pagamentos para o interior do Nordeste.' },
      { perfilId: 'pf-2', status: 'ACEITA', horasAtras: 100, mensagem: 'Obrigada pelo interesse! Podemos marcar uma conversa.' },
    ],
    enviadas: [
      { perfilId: 'pf-3', status: 'PENDENTE', horasAtras: 20 },
      { perfilId: 'pf-6', status: 'ACEITA', horasAtras: 150 },
    ],
  },
  MENTOR: {
    recebidas: [
      { perfilId: 'pf-5', status: 'PENDENTE', horasAtras: 8, mensagem: 'Buscamos mentoria em produto para validar o nosso MVP.' },
      { perfilId: 'pf-2', status: 'PENDENTE', horasAtras: 40, mensagem: 'Sua experiência em validação seria muito valiosa para o nosso time.' },
    ],
    enviadas: [
      { perfilId: 'pf-6', status: 'ACEITA', horasAtras: 72 },
      { perfilId: 'pf-3', status: 'PENDENTE', horasAtras: 12 },
    ],
  },
};