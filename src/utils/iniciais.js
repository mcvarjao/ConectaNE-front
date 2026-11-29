export function obterIniciais(nome) {
  if (!nome) return 'CN';
  return nome
    .split(' ')
    .filter(Boolean)
    .map((parte) => parte[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
}

export function saudacao(data = new Date()) {
  const h = data.getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}