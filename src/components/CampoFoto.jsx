import { useRef, useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { processarImagem } from '../utils/imagem';
import AvatarIniciais from './AvatarIniciais';

/** Envio de foto ou logo: recorta e reduz a imagem no navegador antes de salvar. */
export default function CampoFoto({ label, ajuda, valor, nome, tipo, onChange }) {
  const inputRef = useRef(null);
  const [erro, setErro] = useState('');
  const [processando, setProcessando] = useState(false);

  const aoEscolher = async (e) => {
    const arquivo = e.target.files?.[0];
    e.target.value = ''; // permite escolher o mesmo arquivo de novo
    if (!arquivo) return;
    setErro('');
    setProcessando(true);
    try {
      onChange(await processarImagem(arquivo));
    } catch (err) {
      setErro(err.message);
    } finally {
      setProcessando(false);
    }
  };

  return (
    <div>
      <span className="block text-sm font-medium text-slate-700">{label}</span>
      <div className="mt-2 flex items-center gap-4">
        <AvatarIniciais nome={nome} tipo={tipo} foto={valor} tamanho="w-20 h-20 text-2xl" />
        <div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current.click()}
              disabled={processando}
              className="flex items-center gap-1.5 py-2 px-3 border border-slate-200 hover:border-primary-600 hover:text-primary-600 rounded-xl text-xs font-semibold text-slate-700 transition-colors disabled:opacity-60"
            >
              <Camera size={14} aria-hidden="true" />
              {processando ? 'Processando...' : valor ? 'Trocar imagem' : 'Enviar imagem'}
            </button>
            {valor && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="flex items-center gap-1.5 py-2 px-3 text-xs font-semibold text-slate-600 hover:text-red-600 transition-colors"
              >
                <Trash2 size={14} aria-hidden="true" />
                Remover
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-2">{ajuda}</p>
          {erro && <p role="alert" className="text-xs text-red-700 mt-1">{erro}</p>}
        </div>
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={aoEscolher} className="sr-only" tabIndex={-1} aria-label={label} />
      </div>
    </div>
  );
}