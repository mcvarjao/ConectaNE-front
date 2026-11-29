import { useId, useState } from 'react';
import { X } from 'lucide-react';

/** Lista de termos livres: digite e pressione Enter ou vírgula para adicionar. */
export default function CampoTags({ label, ajuda, placeholder, valor, onChange }) {
  const id = useId();
  const [texto, setTexto] = useState('');

  const adicionar = () => {
    const termo = texto.trim().replace(/,$/, '').trim();
    if (termo && !valor.some((v) => v.toLowerCase() === termo.toLowerCase())) onChange([...valor, termo]);
    setTexto('');
  };

  const aoDigitar = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      adicionar();
    } else if (e.key === 'Backspace' && !texto && valor.length) {
      onChange(valor.slice(0, -1));
    }
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
      {ajuda && <p className="text-xs text-slate-500 mt-0.5">{ajuda}</p>}
      <div className="mt-1 flex flex-wrap items-center gap-1.5 p-2 border border-slate-300 rounded-xl focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500">
        {valor.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs font-medium pl-2 pr-1 py-0.5 rounded-md">
            {tag}
            <button
              type="button"
              onClick={() => onChange(valor.filter((v) => v !== tag))}
              aria-label={`Remover ${tag}`}
              className="p-0.5 rounded hover:bg-primary-100"
            >
              <X size={12} aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={aoDigitar}
          onBlur={adicionar}
          placeholder={valor.length ? '' : placeholder}
          className="flex-1 min-w-32 py-0.5 px-1 text-sm outline-none bg-transparent"
        />
      </div>
    </div>
  );
}