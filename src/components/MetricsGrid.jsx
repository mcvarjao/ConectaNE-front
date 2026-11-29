import { RESUMO_MOCK } from '../constants/resumo';
import { useConexoes } from '../context/ConexoesContext';
import { useMensagens } from '../context/MensagensContext';

export default function MetricsGrid() {
  const { conectados, pendentesRecebidas } = useConexoes();
  const { naoLidasTotal } = useMensagens();

  const metricas = [
    { rotulo: 'Compatibilidades', ...RESUMO_MOCK.compatibilidades, destaque: true },
    {
      rotulo: 'Conexões',
      valor: conectados.length,
      detalhe: pendentesRecebidas ? `${pendentesRecebidas} aguardando você` : 'nenhuma pendente',
    },
    { rotulo: 'Mensagens', valor: naoLidasTotal, detalhe: 'não lidas' },
    { rotulo: 'Visualizações', ...RESUMO_MOCK.visualizacoes },
  ];

  return (
    <section aria-label="Resumo" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metricas.map(({ rotulo, valor, detalhe, destaque }) => (
        <article key={rotulo} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-medium">{rotulo}</span>
          <div className="text-2xl font-black text-primary-600 mt-1">{valor}</div>
          <span className={`text-[11px] font-semibold ${destaque ? 'text-accent-600' : 'text-slate-500'}`}>{detalhe}</span>
        </article>
      ))}
    </section>
  );
}