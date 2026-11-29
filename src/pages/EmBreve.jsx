import { Construction } from 'lucide-react';

/** Página provisória das rotas ainda não implementadas. */
export default function EmBreve({ titulo }) {
  return (
    <section className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
      <Construction size={28} className="mx-auto text-accent-500 mb-3" aria-hidden="true" />
      <h2 className="text-lg font-bold text-primary-600">{titulo}</h2>
      <p className="text-sm text-slate-600 mt-1">Esta tela ainda está em desenvolvimento.</p>
    </section>
  );
}