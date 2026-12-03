const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.erro || "Erro ao comunicar com o servidor");
  }
  return response.json();
}
export const api = {
  login: (email, senha) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, senha }),
    }),
  register: (dados) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(dados) }),
  listarPerfis: (role) =>
    request(role ? `/perfis?role=${encodeURIComponent(role)}` : "/perfis"),
  buscarPerfil: (id) => request(`/perfis/${id}`),
  atualizarPerfil: (id, dados) =>
    request(`/perfis/${id}`, { method: "PUT", body: JSON.stringify(dados) }),
  listarConexoes: (usuarioId) => request(`/conexoes/usuario/${usuarioId}`),
  solicitarConexao: (solicitanteId, destinatarioId, mensagem = null) =>
    request("/conexoes", {
      method: "POST",
      body: JSON.stringify({ solicitanteId, destinatarioId, mensagem }),
    }),
  atualizarStatusConexao: (id, status) =>
    request(`/conexoes/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  buscarConversa: (u1, u2) =>
    request(`/mensagens/conversa?usuario1=${u1}&usuario2=${u2}`),
  enviarMensagem: (remetenteId, destinatarioId, texto) =>
    request("/mensagens", {
      method: "POST",
      body: JSON.stringify({ remetenteId, destinatarioId, texto }),
    }),
  marcarMensagemLida: (id) =>
    request(`/mensagens/${id}/lida`, { method: "PATCH" }),
  obterResumo: (usuarioId) => request(`/resumo/${usuarioId}`),
};
