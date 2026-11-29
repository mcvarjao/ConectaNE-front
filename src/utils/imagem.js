export const TIPOS_IMAGEM = ['image/png', 'image/jpeg', 'image/webp'];
export const TAMANHO_MAX_MB = 5;

/**
 * Valida a imagem, recorta no centro em formato quadrado e reduz para `lado` px.
 * Retorna um data URL JPEG (fundo branco para PNGs transparentes), leve o bastante para o localStorage.
 * Com o backend: enviar o arquivo original em multipart (POST /perfil/me/foto).
 */
export function processarImagem(arquivo, lado = 256) {
  return new Promise((resolve, reject) => {
    if (!TIPOS_IMAGEM.includes(arquivo.type)) {
      return reject(new Error('Use uma imagem PNG, JPG ou WebP.'));
    }
    if (arquivo.size > TAMANHO_MAX_MB * 1024 * 1024) {
      return reject(new Error(`A imagem deve ter no máximo ${TAMANHO_MAX_MB} MB.`));
    }

    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = lado;
      canvas.height = lado;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, lado, lado);
      const menor = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - menor) / 2, (img.height - menor) / 2, menor, menor, 0, 0, lado, lado);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Não foi possível ler essa imagem.'));
    };
    img.src = url;
  });
}