import { useId } from 'react';

/** Campo de formulário com rótulo e ícone opcional (usado em Login, Cadastro e Recuperação). */
export default function CampoTexto({ label, icon: Icon, children, className = '', ...inputProps }) {
  const id = useId();
  const base =
    'block w-full py-2 pr-3 border border-slate-300 rounded-xl text-sm outline-none transition-all focus:border-primary-500 focus:ring-1 focus:ring-primary-500';
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="mt-1 relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icon size={18} aria-hidden="true" />
          </div>
        )}
        {children ? (
          children(id, `${base} ${Icon ? 'pl-10' : 'pl-3'} ${className}`)
        ) : (
          <input id={id} className={`${base} ${Icon ? 'pl-10' : 'pl-3'} ${className}`} {...inputProps} />
        )}
      </div>
    </div>
  );
}